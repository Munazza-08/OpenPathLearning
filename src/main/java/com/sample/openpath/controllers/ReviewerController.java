
package com.sample.openpath.controllers;

import com.sample.openpath.dto.response.ReviewerDashboardResponse;
import com.sample.openpath.services.ReviewerService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sample.openpath.dto.response.ReviewerResourceResponse;
import java.util.List;
import com.sample.openpath.dto.response.ReviewerResourceDetailsResponse;
import com.sample.openpath.dto.request.ReviewRequest;
import jakarta.validation.Valid;
import com.sample.openpath.dto.response.ReviewHistoryResponse;
import java.util.List;

@RestController
@RequestMapping("/api/reviewer")
@RequiredArgsConstructor
public class ReviewerController {

    private final ReviewerService reviewerService;

    @GetMapping("/dashboard")
    public ResponseEntity<ReviewerDashboardResponse> getDashboard() {
        return ResponseEntity.ok(reviewerService.getDashboard());
    }

@GetMapping("/resources/pending")
public ResponseEntity<List<ReviewerResourceResponse>> getPendingResources() {
    return ResponseEntity.ok(reviewerService.getPendingResources());
}

@GetMapping("/resources/{id}")
public ResponseEntity<ReviewerResourceDetailsResponse> getResourceDetails(
        @PathVariable Long id) {

    return ResponseEntity.ok(
            reviewerService.getResourceDetails(id)
    );
}

@PatchMapping("/resources/{id}/approve")
public ResponseEntity<String> approveResource(@PathVariable Long id) {

    return ResponseEntity.ok(
            reviewerService.approveResource(id)
    );
}

@PatchMapping("/resources/{id}/request-changes")
public ResponseEntity<String> requestChanges(
        @PathVariable Long id,
        @Valid @RequestBody ReviewRequest request) {

    return ResponseEntity.ok(
            reviewerService.requestChanges(id, request)
    );
}

@PatchMapping("/resources/{id}/reject")
public ResponseEntity<String> rejectResource(
        @PathVariable Long id,
        @Valid @RequestBody ReviewRequest request) {

    return ResponseEntity.ok(
            reviewerService.rejectResource(id, request)
    );
}
@GetMapping("/history")
public ResponseEntity<List<ReviewHistoryResponse>> getReviewHistory() {

    return ResponseEntity.ok(
            reviewerService.getReviewHistory()
    );
}


}
