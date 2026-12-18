
package com.sample.openpath.services;

import com.sample.openpath.dto.response.ReviewerDashboardResponse;
import com.sample.openpath.enums.ResourceStatus;
import com.sample.openpath.repository.ResourceRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.sample.openpath.dto.response.ReviewerResourceResponse;
import com.sample.openpath.model.Resource;
import java.util.List;

import com.sample.openpath.dto.response.ReviewerResourceDetailsResponse;

import com.sample.openpath.model.Review;
import com.sample.openpath.model.Notification;
import com.sample.openpath.model.User;

import com.sample.openpath.enums.ReviewAction;
import com.sample.openpath.enums.NotificationType;

import com.sample.openpath.repository.ReviewRepository;
import com.sample.openpath.repository.NotificationRepository;
import com.sample.openpath.repository.UserRepository;

import org.springframework.security.core.context.SecurityContextHolder;

import java.time.LocalDateTime;
import com.sample.openpath.dto.request.ReviewRequest;
import com.sample.openpath.dto.response.ReviewHistoryResponse;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewerService {

    private final ResourceRepository resourceRepository;
    private final ReviewRepository reviewRepository;
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public ReviewerDashboardResponse getDashboard() {

        long pending = resourceRepository.countByStatus(
                ResourceStatus.PENDING_REVIEW);

        long approved = resourceRepository.countByStatus(
                ResourceStatus.PUBLISHED);

        long changesRequested = resourceRepository.countByStatus(
                ResourceStatus.CHANGES_REQUESTED);

        long rejected = resourceRepository.countByStatus(
                ResourceStatus.REJECTED);

        long totalReviewed = approved + changesRequested + rejected;

        return new ReviewerDashboardResponse(
                pending,
                approved,
                changesRequested,
                rejected,
                totalReviewed
        );
    }

@Transactional(readOnly = true)
public List<ReviewerResourceResponse> getPendingResources() {

    List<Resource> resources = resourceRepository.findByStatusOrderByResourceIdDesc(
            ResourceStatus.PENDING_REVIEW
    );

    return resources.stream()
            .map(resource -> new ReviewerResourceResponse(
                    resource.getResourceId(),
                    resource.getTitle(),
                    resource.getTopic().getTopicName(),
                    resource.getContributor().getName(),
                    resource.getResourceType(),
                    resource.getLanguage(),
                    resource.getLearningLevel(),
                    resource.getFileUrl(),
                    resource.getFileSizeMb(),
                    resource.getMinimumSpeed()
            ))
            .toList();
}

@Transactional(readOnly = true)
public ReviewerResourceDetailsResponse getResourceDetails(Long resourceId) {

    Resource resource = resourceRepository.findById(resourceId)
            .orElseThrow(() -> new RuntimeException("Resource not found"));

    return new ReviewerResourceDetailsResponse(
            resource.getResourceId(),
            resource.getTitle(),
            resource.getTopic().getTopicName(),
            resource.getContributor().getName(),
            resource.getContributor().getEmail(),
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
public String approveResource(Long resourceId) {

    // Get logged-in reviewer
    String email = SecurityContextHolder.getContext()
            .getAuthentication().getName();

    User reviewer = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Reviewer not found"));

    // Find resource
    Resource resource = resourceRepository.findById(resourceId)
            .orElseThrow(() -> new RuntimeException("Resource not found"));

    // Prevent self-review
    if (resource.getContributor().getUserId()
            .equals(reviewer.getUserId())) {
        throw new RuntimeException("Reviewer cannot review their own resource");
    }

    // Only pending resources can be approved
    if (resource.getStatus() != ResourceStatus.PENDING_REVIEW) {
        throw new RuntimeException("Only pending resources can be approved");
    }

    // Update resource status
    resource.setStatus(ResourceStatus.PUBLISHED);
    resourceRepository.save(resource);

    // Save review record
    Review review = new Review();
    review.setResource(resource);
    review.setReviewer(reviewer);
    review.setAction(ReviewAction.APPROVED);
    review.setComments("Resource approved");
    review.setReviewedAt(LocalDateTime.now());

    reviewRepository.save(review);

    // Notify contributor
    Notification notification = new Notification();
    notification.setUser(resource.getContributor());
    notification.setResource(resource);
    notification.setMessage(
            "Your resource '" + resource.getTitle() + "' has been approved."
    );
    notification.setNotificationType(NotificationType.RESOURCE_APPROVED);
    notification.setRead(false);

    notificationRepository.save(notification);

    return "Resource approved successfully";
}

@Transactional
public String requestChanges(Long resourceId, ReviewRequest request) {

    // Get logged-in reviewer
    String email = SecurityContextHolder.getContext()
            .getAuthentication().getName();

    User reviewer = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Reviewer not found"));

    // Find resource
    Resource resource = resourceRepository.findById(resourceId)
            .orElseThrow(() -> new RuntimeException("Resource not found"));

    // Prevent self-review
    if (resource.getContributor().getUserId()
            .equals(reviewer.getUserId())) {
        throw new RuntimeException("Reviewer cannot review their own resource");
    }

    // Only pending resources can be reviewed
    if (resource.getStatus() != ResourceStatus.PENDING_REVIEW) {
        throw new RuntimeException("Only pending resources can be reviewed");
    }

    // Update resource status
    resource.setStatus(ResourceStatus.CHANGES_REQUESTED);
    resourceRepository.save(resource);

    // Save review history
    Review review = new Review();
    review.setResource(resource);
    review.setReviewer(reviewer);
    review.setAction(ReviewAction.CHANGES_REQUESTED);
    review.setComments(request.getComments());
    review.setReviewedAt(LocalDateTime.now());

    reviewRepository.save(review);

    // Notify contributor
    Notification notification = new Notification();
    notification.setUser(resource.getContributor());
    notification.setResource(resource);
    notification.setMessage(
            "Changes requested for your resource '"
                    + resource.getTitle() + "': " + request.getComments()
    );
    notification.setNotificationType(NotificationType.CHANGES_REQUESTED);
    notification.setRead(false);

    notificationRepository.save(notification);

    return "Changes requested successfully";
}

@Transactional
public String rejectResource(Long resourceId, ReviewRequest request) {

    String email = SecurityContextHolder.getContext()
            .getAuthentication().getName();

    User reviewer = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Reviewer not found"));

    Resource resource = resourceRepository.findById(resourceId)
            .orElseThrow(() -> new RuntimeException("Resource not found"));

    // Prevent self-review
    if (resource.getContributor().getUserId()
            .equals(reviewer.getUserId())) {
        throw new RuntimeException("Reviewer cannot review their own resource");
    }

    // Only pending resources can be rejected
    if (resource.getStatus() != ResourceStatus.PENDING_REVIEW) {
        throw new RuntimeException("Only pending resources can be rejected");
    }

    // Update status
    resource.setStatus(ResourceStatus.REJECTED);
    resourceRepository.save(resource);

    // Save review history
    Review review = new Review();
    review.setResource(resource);
    review.setReviewer(reviewer);
    review.setAction(ReviewAction.REJECTED);
    review.setComments(request.getComments());
    review.setReviewedAt(LocalDateTime.now());

    reviewRepository.save(review);

    // Notify contributor
    Notification notification = new Notification();
    notification.setUser(resource.getContributor());
    notification.setResource(resource);
    notification.setMessage(
            "Your resource '" + resource.getTitle()
                    + "' has been rejected: " + request.getComments()
    );
    notification.setNotificationType(NotificationType.GENERAL);
    notification.setRead(false);

    notificationRepository.save(notification);

    return "Resource rejected successfully";
}
public List<ReviewHistoryResponse> getReviewHistory() {

    String email = SecurityContextHolder.getContext()
            .getAuthentication().getName();

    User reviewer = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Reviewer not found"));

    List<Review> reviews =
            reviewRepository.findByReviewerUserIdOrderByReviewedAtDesc(
                    reviewer.getUserId()
            );

    return reviews.stream()
            .map(review -> new ReviewHistoryResponse(
                    review.getReviewId(),
                    review.getResource().getResourceId(),
                    review.getResource().getTitle(),
                    review.getAction(),
                    review.getComments(),
                    review.getReviewedAt()
            ))
            .toList();
}


}
