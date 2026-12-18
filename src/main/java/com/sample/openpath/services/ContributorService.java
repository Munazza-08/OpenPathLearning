
package com.sample.openpath.services;
import com.sample.openpath.dto.response.ContributorResourceResponse;
import com.sample.openpath.dto.response.ContributorNotificationResponse;
import com.sample.openpath.model.Notification;
import com.sample.openpath.repository.NotificationRepository;
import com.sample.openpath.dto.response.ContributorDashboardResponse;
import com.sample.openpath.dto.response.RecentResourceResponse;
import com.sample.openpath.enums.ResourceStatus;
import com.sample.openpath.model.Resource;
import com.sample.openpath.model.User;
import com.sample.openpath.repository.ResourceRepository;
import com.sample.openpath.repository.UserRepository;
import com.sample.openpath.dto.request.ResourceRequest;
import com.sample.openpath.enums.Role;
import com.sample.openpath.enums.ResourceType;
import com.sample.openpath.model.Topic;
import com.sample.openpath.repository.TopicRepository;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.*;
import java.util.UUID;
import lombok.RequiredArgsConstructor;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.sample.openpath.dto.request.UpdateContributorProfileRequest;
import com.sample.openpath.dto.response.ContributorProfileResponse;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ContributorService {

    private final ResourceRepository resourceRepository;
    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final NotificationRepository notificationRepository;
    @Transactional(readOnly = true)
    public ContributorDashboardResponse getDashboard() {

        // Get the currently authenticated user
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null ||
                !authentication.isAuthenticated() ||
                "anonymousUser".equals(authentication.getPrincipal())) {

            throw new AccessDeniedException("Please login first");
        }

        // Find contributor using authenticated email
        String email = authentication.getName();

        User contributor = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Contributor not found"));

        Long contributorId = contributor.getUserId();

        // Calculate dashboard statistics
        long totalResources =
                resourceRepository.countByContributorUserId(contributorId);

        long pendingReview =
                resourceRepository.countByContributorUserIdAndStatus(
                        contributorId, ResourceStatus.PENDING_REVIEW);

        long published =
                resourceRepository.countByContributorUserIdAndStatus(
                        contributorId, ResourceStatus.PUBLISHED);

        long changesRequested =
                resourceRepository.countByContributorUserIdAndStatus(
                        contributorId, ResourceStatus.CHANGES_REQUESTED);

        long rejected =
                resourceRepository.countByContributorUserIdAndStatus(
                        contributorId, ResourceStatus.REJECTED);

        // Get latest five submissions
        List<RecentResourceResponse> recentSubmissions =
                resourceRepository
                        .findTop5ByContributorUserIdOrderByResourceIdDesc(
                                contributorId)
                        .stream()
                        .map(this::convertToRecentResourceResponse)
                        .toList();

        return new ContributorDashboardResponse(
                totalResources,
                pendingReview,
                published,
                changesRequested,
                rejected,
                recentSubmissions
        );
    }

    private RecentResourceResponse convertToRecentResourceResponse(
            Resource resource) {

        return new RecentResourceResponse(
                resource.getResourceId(),
                resource.getTitle(),
                resource.getTopic().getTopicName(),
                resource.getResourceType(),
                resource.getStatus()
        );
    }

private final Path uploadDirectory =
        Paths.get("uploads").toAbsolutePath().normalize();

public String submitResource(
        ResourceRequest request,
        MultipartFile file) throws IOException {

    User contributor = getLoggedInContributor();

    Topic topic = topicRepository.findById(request.getTopicId())
            .orElseThrow(() ->
                    new RuntimeException("Topic not found"));

    boolean hasFile = file != null && !file.isEmpty();

    boolean hasUrl = request.getFileUrl() != null
            && !request.getFileUrl().isBlank();

    if (hasFile == hasUrl) {
        throw new IllegalArgumentException(
                "Provide either a file upload or a resource URL");
    }

    String fileUrl;

    if (hasFile) {

        String originalName = file.getOriginalFilename();

        String extension = originalName == null ? "" :
                originalName.substring(originalName.lastIndexOf('.') + 1)
                        .toLowerCase();

        if (request.getResourceType() == ResourceType.PDF
                && !"pdf".equals(extension)) {
            throw new IllegalArgumentException("Only PDF files are allowed");
        }

        if (request.getResourceType() == ResourceType.VIDEO
                && !List.of("mp4", "webm", "mov").contains(extension)) {
            throw new IllegalArgumentException("Unsupported video format");
        }

        Files.createDirectories(uploadDirectory);

        String storedName = UUID.randomUUID() + "." + extension;

        Path destination = uploadDirectory.resolve(storedName).normalize();

        if (!destination.startsWith(uploadDirectory)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        Files.copy(file.getInputStream(), destination);

        fileUrl = "/uploads/" + storedName;

    } else {

        fileUrl = request.getFileUrl().trim();
    }

    Resource resource = new Resource();

    resource.setTitle(request.getTitle());
    resource.setTopic(topic);
    resource.setContributor(contributor);
    resource.setResourceType(request.getResourceType());
    resource.setLanguage(request.getLanguage());
    resource.setLearningLevel(request.getLearningLevel());
    resource.setFileUrl(fileUrl);
    resource.setFileSizeMb(request.getFileSizeMb());
    resource.setMinimumSpeed(request.getMinimumSpeed());
    resource.setStatus(ResourceStatus.PENDING_REVIEW);

    resourceRepository.save(resource);

    return "Resource submitted successfully for review";
}

private User getLoggedInContributor() {

    Authentication authentication =
            SecurityContextHolder.getContext().getAuthentication();

    if (authentication == null ||
            !authentication.isAuthenticated() ||
            "anonymousUser".equals(authentication.getPrincipal())) {
        throw new AccessDeniedException("Please login first");
    }

    User user = userRepository.findByEmail(authentication.getName())
            .orElseThrow(() ->
                    new RuntimeException("User not found"));

    if (user.getRole() != Role.CONTRIBUTOR) {
    	throw new AccessDeniedException(
    		    "Only contributors can access this operation"
    		);
    }

    return user;
}

@Transactional(readOnly = true)
public List<ContributorResourceResponse> getMyResources() {

    User contributor = getLoggedInContributor();

    return resourceRepository
            .findByContributorUserId(contributor.getUserId())
            .stream()
            .map(resource -> new ContributorResourceResponse(
                    resource.getResourceId(),
                    resource.getTitle(),
                    resource.getTopic().getTopicName(),
                    resource.getResourceType(),
                    resource.getLanguage(),
                    resource.getLearningLevel(),
                    resource.getFileUrl(),
                    resource.getFileSizeMb(),
                    resource.getMinimumSpeed(),
                    resource.getStatus()
            ))
            .toList();
}

@Transactional(readOnly = true)
public ContributorResourceResponse getResourceById(Long resourceId) {

    User contributor = getLoggedInContributor();

    Resource resource = resourceRepository
            .findById(resourceId)
            .orElseThrow(() ->
                    new RuntimeException("Resource not found"));

    // Ensure the resource belongs to the logged-in contributor
    if (!resource.getContributor().getUserId()
            .equals(contributor.getUserId())) {

        throw new AccessDeniedException(
                "You are not allowed to access this resource");
    }

    return new ContributorResourceResponse(
            resource.getResourceId(),
            resource.getTitle(),
            resource.getTopic().getTopicName(),
            resource.getResourceType(),
            resource.getLanguage(),
            resource.getLearningLevel(),
            resource.getFileUrl(),
            resource.getFileSizeMb(),
            resource.getMinimumSpeed(),
            resource.getStatus()
    );
}

@Transactional
public String updateResource(
        Long resourceId,
        ResourceRequest request,
        MultipartFile file) throws IOException {

    User contributor = getLoggedInContributor();

    Resource resource = resourceRepository.findById(resourceId)
            .orElseThrow(() ->
                    new RuntimeException("Resource not found"));

    // Check ownership
    if (!resource.getContributor().getUserId()
            .equals(contributor.getUserId())) {
        throw new AccessDeniedException(
                "You cannot update another contributor's resource");
    }

    // Check resource status
    if (resource.getStatus() != ResourceStatus.PENDING_REVIEW
            && resource.getStatus() != ResourceStatus.CHANGES_REQUESTED) {
        throw new IllegalStateException(
                "Only pending or changes-requested resources can be updated");
    }

    Topic topic = topicRepository.findById(request.getTopicId())
            .orElseThrow(() ->
                    new RuntimeException("Topic not found"));

    boolean hasFile = file != null && !file.isEmpty();

    boolean hasUrl = request.getFileUrl() != null
            && !request.getFileUrl().isBlank();

    if (hasFile && hasUrl) {
        throw new IllegalArgumentException(
                "Provide either a file or a URL, not both");
    }

    // Replace existing file/URL only when a new one is provided
    if (hasFile) {

        String originalName = file.getOriginalFilename();

        String extension = originalName == null ? "" :
                originalName.substring(originalName.lastIndexOf('.') + 1)
                        .toLowerCase();

        if (request.getResourceType() == ResourceType.PDF
                && !"pdf".equals(extension)) {
            throw new IllegalArgumentException("Only PDF files are allowed");
        }

        if (request.getResourceType() == ResourceType.VIDEO
                && !List.of("mp4", "webm", "mov").contains(extension)) {
            throw new IllegalArgumentException("Unsupported video format");
        }

        Files.createDirectories(uploadDirectory);

        String storedName = UUID.randomUUID() + "." + extension;

        Path destination = uploadDirectory.resolve(storedName).normalize();

        if (!destination.startsWith(uploadDirectory)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        Files.copy(file.getInputStream(), destination);

        resource.setFileUrl("/uploads/" + storedName);

    } else if (hasUrl) {

        resource.setFileUrl(request.getFileUrl().trim());
    }

    resource.setTitle(request.getTitle());
    resource.setTopic(topic);
    resource.setResourceType(request.getResourceType());
    resource.setLanguage(request.getLanguage());
    resource.setLearningLevel(request.getLearningLevel());
    resource.setFileSizeMb(request.getFileSizeMb());
    resource.setMinimumSpeed(request.getMinimumSpeed());

    resource.setStatus(ResourceStatus.PENDING_REVIEW);

    resourceRepository.save(resource);

    return "Resource updated successfully and submitted for review";
}

@Transactional
public String deleteResource(Long resourceId) {

    User contributor = getLoggedInContributor();

    Resource resource = resourceRepository.findById(resourceId)
            .orElseThrow(() ->
                    new RuntimeException("Resource not found"));

    // Check ownership
    if (!resource.getContributor().getUserId()
            .equals(contributor.getUserId())) {

        throw new AccessDeniedException(
                "You cannot delete another contributor's resource");
    }

    // Allow deletion only before approval
    if (resource.getStatus() != ResourceStatus.PENDING_REVIEW
            && resource.getStatus() != ResourceStatus.CHANGES_REQUESTED) {

        throw new IllegalStateException(
                "Only pending or changes-requested resources can be deleted");
    }

    resourceRepository.delete(resource);

    return "Resource deleted successfully";
}
public ContributorProfileResponse getMyProfile() {

    User contributor = getLoggedInContributor();

    return new ContributorProfileResponse(
        contributor.getUserId(),
        contributor.getName(),
        contributor.getEmail(),
        contributor.getRole()
    );
}

@Transactional
public ContributorProfileResponse updateMyProfile(
        UpdateContributorProfileRequest request) {

    User contributor = getLoggedInContributor();

    contributor.setName(request.getName().trim());

    User updatedContributor = userRepository.save(contributor);

    return new ContributorProfileResponse(
        updatedContributor.getUserId(),
        updatedContributor.getName(),
        updatedContributor.getEmail(),
        updatedContributor.getRole()
    );
}
@Transactional(readOnly = true)
public List<ContributorNotificationResponse> getMyNotifications() {

    User contributor = getLoggedInContributor();

    List<Notification> notifications =
            notificationRepository.findByUserUserIdOrderByNotificationIdDesc(
                    contributor.getUserId()
            );

    return notifications.stream()
            .map(notification -> new ContributorNotificationResponse(
                    notification.getNotificationId(),
                    notification.getResource() != null
                            ? notification.getResource().getResourceId()
                            : null,
                    notification.getMessage(),
                    notification.getNotificationType(),
                    notification.isRead()
            ))
            .toList();
}
@Transactional
public String markNotificationAsRead(Long notificationId) {

    User contributor = getLoggedInContributor();

    Notification notification = notificationRepository
            .findById(notificationId)
            .orElseThrow(() -> new RuntimeException("Notification not found"));

    if (!notification.getUser().getUserId()
            .equals(contributor.getUserId())) {
    	throw new AccessDeniedException(
    		    "You cannot access this notification"
    		);
    }

    notification.setRead(true);

    notificationRepository.save(notification);

    return "Notification marked as read successfully";
}
}
