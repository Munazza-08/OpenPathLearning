package com.sample.openpath.services;

import com.sample.openpath.dto.response.LearnerResourceResponse;
import com.sample.openpath.enums.ResourceStatus;
import com.sample.openpath.enums.ResourceType;
import com.sample.openpath.model.Resource;
import com.sample.openpath.model.Topic;
import com.sample.openpath.repository.ResourceRepository;
import com.sample.openpath.repository.TopicRepository;
import com.sample.openpath.repository.UserRepository;
import com.sample.openpath.repository.WatchHistoryRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.sample.openpath.model.Bookmark;
import com.sample.openpath.model.LearnerPreference;
import com.sample.openpath.repository.BookmarkRepository;
import com.sample.openpath.repository.LearnerPreferenceRepository;

import java.time.LocalDateTime;
import com.sample.openpath.model.User;
import com.sample.openpath.dto.response.LearnerAnalyticsResponse;
import com.sample.openpath.dto.response.LearnerDashboardResponse;
import com.sample.openpath.dto.response.LearnerPreferenceResponse;
import com.sample.openpath.dto.request.LearnerPreferenceRequest;
import com.sample.openpath.dto.request.WatchHistoryRequest;
import com.sample.openpath.dto.response.WatchHistoryResponse;
import com.sample.openpath.model.WatchHistory;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.HashSet;
import java.util.List;
import com.sample.openpath.dto.response.LearnerRecommendationResponse;

@Service
@RequiredArgsConstructor
public class LearnerService {

    private final ResourceRepository resourceRepository;
    private final BookmarkRepository bookmarkRepository;
    private final UserRepository userRepository;
    private final WatchHistoryRepository watchHistoryRepository;
    private final LearnerPreferenceRepository learnerPreferenceRepository;
    private final TopicRepository topicRepository;

    @Transactional(readOnly = true)
    public List<LearnerResourceResponse> getPublishedResources() {

        List<Resource> resources =
                resourceRepository.findByStatusOrderByResourceIdDesc(
                        ResourceStatus.PUBLISHED
                );

        return resources.stream()
                .map(resource -> new LearnerResourceResponse(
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
    public List<LearnerResourceResponse> searchResources(String keyword) {

        List<Resource> resources;

        if (keyword == null || keyword.isBlank()) {
            resources = resourceRepository
                    .findByStatusOrderByResourceIdDesc(ResourceStatus.PUBLISHED);
        } else {
            resources = resourceRepository
                    .findByStatusAndTitleContainingIgnoreCase(
                            ResourceStatus.PUBLISHED, keyword.trim()
                    );
        }

        return resources.stream()
                .map(resource -> new LearnerResourceResponse(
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
    public List<LearnerResourceResponse> filterResources(
            String keyword,
            Long topicId,
            String language,
            String learningLevel,
            ResourceType resourceType) {

        List<Resource> resources = resourceRepository.searchAndFilterResources(
                ResourceStatus.PUBLISHED,
                (keyword == null || keyword.isBlank()) ? null : keyword.trim(),
                topicId,
                (language == null || language.isBlank()) ? null : language.trim(),
                (learningLevel == null || learningLevel.isBlank()) ? null : learningLevel.trim(),
                resourceType
        );

        return resources.stream()
                .map(resource -> new LearnerResourceResponse(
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
    public LearnerResourceResponse getResourceDetails(Long resourceId) {

        Resource resource = resourceRepository.findById(resourceId)
                .filter(r -> r.getStatus() == ResourceStatus.PUBLISHED)
                .orElseThrow(() ->
                        new RuntimeException("Published resource not found")
                );

        return new LearnerResourceResponse(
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
        );
    }
    @Transactional
    public String addBookmark(Long resourceId) {

        // Get logged-in learner
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check whether resource exists and is published
        Resource resource = resourceRepository.findById(resourceId)
                .filter(r -> r.getStatus() == ResourceStatus.PUBLISHED)
                .orElseThrow(() -> new RuntimeException("Published resource not found"));

        // Prevent duplicate bookmarks
        if (bookmarkRepository.existsByUserUserIdAndResourceResourceId(
                learner.getUserId(), resourceId)) {
            throw new RuntimeException("Resource already bookmarked");
        }

        // Create bookmark
        Bookmark bookmark = new Bookmark();
        bookmark.setUser(learner);
        bookmark.setResource(resource);
        bookmark.setCreatedAt(LocalDateTime.now());

        bookmarkRepository.save(bookmark);

        return "Resource bookmarked successfully";
    }
    @Transactional(readOnly = true)
    public List<LearnerResourceResponse> getMyBookmarks() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Bookmark> bookmarks =
                bookmarkRepository.findByUserUserId(learner.getUserId());

        return bookmarks.stream()
                .filter(bookmark ->
                        bookmark.getResource().getStatus() == ResourceStatus.PUBLISHED)
                .map(bookmark -> {
                    Resource resource = bookmark.getResource();

                    return new LearnerResourceResponse(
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
                    );
                })
                .toList();
    }
    @Transactional
    public String removeBookmark(Long resourceId) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        boolean exists = bookmarkRepository
                .existsByUserUserIdAndResourceResourceId(
                        learner.getUserId(), resourceId);

        if (!exists) {
            throw new RuntimeException("Bookmark not found");
        }

        bookmarkRepository.deleteByUserUserIdAndResourceResourceId(
                learner.getUserId(), resourceId);

        return "Bookmark removed successfully";
    }
    @Transactional(readOnly = true)
    public LearnerDashboardResponse getDashboard() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Long userId = learner.getUserId();

        long totalResources =
                resourceRepository.countByStatus(ResourceStatus.PUBLISHED);

        long totalBookmarks =
                bookmarkRepository.countByUserUserId(userId);

        long totalWatched =
                watchHistoryRepository.countByUserUserId(userId);

        List<LearnerResourceResponse> recentlyAccessed =
                watchHistoryRepository
                        .findTop5ByUserUserIdOrderByLastAccessedAtDesc(userId)
                        .stream()
                        .filter(history -> history.getResource().getStatus()
                                == ResourceStatus.PUBLISHED)
                        .map(history -> {
                            Resource resource = history.getResource();

                            return new LearnerResourceResponse(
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
                            );
                        })
                        .toList();

        return new LearnerDashboardResponse(
                totalResources,
                totalBookmarks,
                totalWatched,
                recentlyAccessed
        );
    }
    @Transactional
    public WatchHistoryResponse updateWatchHistory(
            Long resourceId, WatchHistoryRequest request) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Resource resource = resourceRepository.findById(resourceId)
                .filter(r -> r.getStatus() == ResourceStatus.PUBLISHED)
                .orElseThrow(() ->
                        new RuntimeException("Published resource not found"));

        WatchHistory history = watchHistoryRepository
                .findByUserUserIdAndResourceResourceId(
                        learner.getUserId(), resourceId)
                .orElseGet(() -> {
                    WatchHistory newHistory = new WatchHistory();
                    newHistory.setUser(learner);
                    newHistory.setResource(resource);
                    return newHistory;
                });

        history.setProgressPercentage(
                request.getProgressPercentage() != null
                        ? request.getProgressPercentage() : 0.0);

        history.setLastPositionSeconds(
                request.getLastPositionSeconds() != null
                        ? request.getLastPositionSeconds() : 0L);

        history.setCompleted(
                Boolean.TRUE.equals(request.getCompleted()));

        history.setLastAccessedAt(LocalDateTime.now());

        WatchHistory saved = watchHistoryRepository.save(history);

        return new WatchHistoryResponse(
                saved.getHistoryId(),
                resource.getResourceId(),
                resource.getTitle(),
                saved.getProgressPercentage(),
                saved.getLastPositionSeconds(),
                saved.isCompleted(),
                saved.getLastAccessedAt()
        );
    }
    @Transactional(readOnly = true)
    public List<WatchHistoryResponse> getWatchHistory() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return watchHistoryRepository
                .findByUserUserId(learner.getUserId())
                .stream()
                .map(history -> new WatchHistoryResponse(
                        history.getHistoryId(),
                        history.getResource().getResourceId(),
                        history.getResource().getTitle(),
                        history.getProgressPercentage(),
                        history.getLastPositionSeconds(),
                        history.isCompleted(),
                        history.getLastAccessedAt()
                ))
                .toList();
    }
    @Transactional
    public LearnerPreferenceResponse updatePreferences(
            LearnerPreferenceRequest request) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LearnerPreference preference = learnerPreferenceRepository
                .findByUserUserId(learner.getUserId())
                .orElseGet(() -> {
                    LearnerPreference newPreference =
                            new LearnerPreference();
                    newPreference.setUser(learner);
                    return newPreference;
                });

        List<Topic> topics = request.getPreferredTopicIds() == null
                ? List.of()
                : topicRepository.findAllById(
                        request.getPreferredTopicIds());

        if (request.getPreferredTopicIds() != null
                && topics.size() != request.getPreferredTopicIds()
                        .stream().distinct().count()) {
            throw new RuntimeException("One or more topics not found");
        }

        preference.setLanguage(request.getLanguage());
        preference.setLearningLevel(request.getLearningLevel());
        preference.setInternetSpeed(request.getInternetSpeed());
        preference.setPreferredTopics(new HashSet<>(topics));

        LearnerPreference saved =
                learnerPreferenceRepository.save(preference);

        List<Long> preferredTopicIds = saved.getPreferredTopics()
                .stream()
                .map(Topic::getTopicId)
                .toList();

        return new LearnerPreferenceResponse(
                saved.getPreferenceId(),
                saved.getLanguage(),
                saved.getLearningLevel(),
                saved.getInternetSpeed(),
                preferredTopicIds
        );
    }
    @Transactional(readOnly = true)
    public LearnerPreferenceResponse getPreferences() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LearnerPreference preference = learnerPreferenceRepository
                .findByUserUserId(learner.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("Learning preferences not found"));

        List<Long> preferredTopicIds = preference.getPreferredTopics()
                .stream()
                .map(Topic::getTopicId)
                .toList();

        return new LearnerPreferenceResponse(
                preference.getPreferenceId(),
                preference.getLanguage(),
                preference.getLearningLevel(),
                preference.getInternetSpeed(),
                preferredTopicIds
        );
    }
    @Transactional(readOnly = true)
    public List<LearnerRecommendationResponse> getRecommendations() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User learner = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LearnerPreference preference = learnerPreferenceRepository
                .findByUserUserId(learner.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("Please set your learning preferences first"));

        List<Resource> resources = resourceRepository.findByStatus(
                ResourceStatus.PUBLISHED);

        Set<Long> preferredTopicIds = preference.getPreferredTopics()
                .stream()
                .map(Topic::getTopicId)
                .collect(Collectors.toSet());

        return resources.stream()
                .filter(resource ->
                        preferredTopicIds.contains(
                                resource.getTopic().getTopicId())
                        || resource.getLanguage().equalsIgnoreCase(
                                preference.getLanguage())
                        || resource.getLearningLevel().equalsIgnoreCase(
                                preference.getLearningLevel()))
                .map(resource -> {

                    String reason;

                    if (preferredTopicIds.contains(
                            resource.getTopic().getTopicId())) {
                        reason = "Matches your preferred topic";
                    } else if (resource.getLanguage().equalsIgnoreCase(
                            preference.getLanguage())) {
                        reason = "Matches your preferred language";
                    } else {
                        reason = "Matches your learning level";
                    }

                    LearnerResourceResponse response =
                            new LearnerResourceResponse(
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
                            );

                    return new LearnerRecommendationResponse(
                            response, reason);
                })
                .toList();
    }

@Transactional(readOnly = true)
public LearnerAnalyticsResponse getLearningAnalytics() {

    String email = SecurityContextHolder.getContext()
            .getAuthentication().getName();

    User learner = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    List<WatchHistory> histories =
            watchHistoryRepository.findByUserUserId(learner.getUserId());

    long totalResources = histories.size();

    long completedResources = histories.stream()
            .filter(WatchHistory::isCompleted)
            .count();

    long inProgressResources = histories.stream()
            .filter(history -> !history.isCompleted())
            .count();

    double averageProgress = histories.stream()
            .mapToDouble(WatchHistory::getProgressPercentage)
            .average()
            .orElse(0.0);

    double completionRate = totalResources == 0
            ? 0.0
            : (completedResources * 100.0) / totalResources;

    long totalBookmarks =
            bookmarkRepository.countByUserUserId(learner.getUserId());

    return new LearnerAnalyticsResponse(
            totalResources,
            completedResources,
            inProgressResources,
            Math.round(averageProgress * 100.0) / 100.0,
            Math.round(completionRate * 100.0) / 100.0,
            totalBookmarks
    );
}

}