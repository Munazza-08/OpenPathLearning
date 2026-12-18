package com.sample.openpath.controllers;

import com.sample.openpath.dto.response.LearnerResourceResponse;
import com.sample.openpath.enums.ResourceType;
import com.sample.openpath.services.LearnerService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import com.sample.openpath.dto.response.LearnerDashboardResponse;
import com.sample.openpath.dto.response.LearnerPreferenceResponse;
import com.sample.openpath.dto.response.LearnerRecommendationResponse;
import com.sample.openpath.dto.request.LearnerPreferenceRequest;
import com.sample.openpath.dto.request.WatchHistoryRequest;
import com.sample.openpath.dto.response.WatchHistoryResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestBody;
import com.sample.openpath.dto.response.LearnerAnalyticsResponse;

import java.util.List;

@RestController
@RequestMapping("/api/learner")
@RequiredArgsConstructor
public class LearnerController {

    private final LearnerService learnerService;

    @GetMapping("/resources")
    public ResponseEntity<List<LearnerResourceResponse>> getPublishedResources() {

        return ResponseEntity.ok(
                learnerService.getPublishedResources()
        );
    }
    @GetMapping("/resources/search")
    public ResponseEntity<List<LearnerResourceResponse>> searchResources(
            @RequestParam(required = false) String keyword) {

        return ResponseEntity.ok(
                learnerService.searchResources(keyword)
        );
    }
    @GetMapping("/resources/filter")
    public ResponseEntity<List<LearnerResourceResponse>> filterResources(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long topicId,
            @RequestParam(required = false) String language,
            @RequestParam(required = false) String learningLevel,
            @RequestParam(required = false) ResourceType resourceType) {

        return ResponseEntity.ok(
                learnerService.filterResources(
                        keyword, topicId, language, learningLevel, resourceType
                )
        );
    }
    @GetMapping("/resources/{id}")
    public ResponseEntity<LearnerResourceResponse> getResourceDetails(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                learnerService.getResourceDetails(id)
        );
    }
    @PostMapping("/bookmarks/{resourceId}")
    public ResponseEntity<String> addBookmark(
            @PathVariable Long resourceId) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(learnerService.addBookmark(resourceId));
    }
    @GetMapping("/bookmarks")
    public ResponseEntity<List<LearnerResourceResponse>> getMyBookmarks() {

        return ResponseEntity.ok(learnerService.getMyBookmarks());
    }
    @DeleteMapping("/bookmarks/{resourceId}")
    public ResponseEntity<String> removeBookmark(
            @PathVariable Long resourceId) {

        return ResponseEntity.ok(
                learnerService.removeBookmark(resourceId)
        );
    }
    @GetMapping("/dashboard")
    public ResponseEntity<LearnerDashboardResponse> getDashboard() {

        return ResponseEntity.ok(learnerService.getDashboard());
    }
    @PostMapping("/watch-history/{resourceId}")
    public ResponseEntity<WatchHistoryResponse> updateWatchHistory(
            @PathVariable Long resourceId,
            @Valid @RequestBody WatchHistoryRequest request) {

        return ResponseEntity.ok(
                learnerService.updateWatchHistory(resourceId, request)
        );
    }
    @GetMapping("/watch-history")
    public ResponseEntity<List<WatchHistoryResponse>> getWatchHistory() {

        return ResponseEntity.ok(learnerService.getWatchHistory());
    }
    @PutMapping("/preferences")
    public ResponseEntity<LearnerPreferenceResponse> updatePreferences(
            @RequestBody LearnerPreferenceRequest request) {

        return ResponseEntity.ok(
                learnerService.updatePreferences(request)
        );
    }
    @GetMapping("/preferences")
    public ResponseEntity<LearnerPreferenceResponse> getPreferences() {

        return ResponseEntity.ok(
                learnerService.getPreferences()
        );
    }
    @GetMapping("/recommendations")
    public ResponseEntity<List<LearnerRecommendationResponse>> getRecommendations() {

        return ResponseEntity.ok(
                learnerService.getRecommendations()
        );
    }

@GetMapping("/analytics")
public ResponseEntity<LearnerAnalyticsResponse> getLearningAnalytics() {
    return ResponseEntity.ok(learnerService.getLearningAnalytics());
}

}