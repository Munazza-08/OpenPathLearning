
package com.sample.openpath.controllers;
import com.sample.openpath.dto.response.ContributorResourceResponse;
import com.sample.openpath.dto.request.UpdateContributorProfileRequest;
import com.sample.openpath.dto.response.ContributorProfileResponse;
import jakarta.validation.Valid;
import java.util.List;
import com.sample.openpath.dto.response.ContributorDashboardResponse;
import com.sample.openpath.dto.request.ResourceRequest;
import com.sample.openpath.services.ContributorService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.http.MediaType;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.sample.openpath.dto.response.ContributorNotificationResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import com.sample.openpath.dto.response.ContributorResourceResponse;
@RestController
@RequestMapping("/api/contributor")
@RequiredArgsConstructor
public class ContributorController {

    private final ContributorService contributorService;

    @GetMapping("/dashboard")
    public ResponseEntity<ContributorDashboardResponse> getDashboard() {

        ContributorDashboardResponse response =
                contributorService.getDashboard();

        return ResponseEntity.ok(response);
    }

@GetMapping("/resources")
public ResponseEntity<List<ContributorResourceResponse>> getMyResources() {

    List<ContributorResourceResponse> resources =
            contributorService.getMyResources();

    return ResponseEntity.ok(resources);
}

@GetMapping("/resources/{id}")
public ResponseEntity<ContributorResourceResponse> getResourceById(
        @PathVariable Long id) {

    return ResponseEntity.ok(
            contributorService.getResourceById(id)
    );
}


    @PostMapping(
            value = "/resources",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<String> submitResource(
            @Valid @RequestPart("resource") ResourceRequest request,
            @RequestPart(value = "file", required = false) MultipartFile file)
            throws IOException {

//        // Temporary debugging statements
//        System.out.println("File part received: " + (file != null));
//        System.out.println("File empty: " + (file == null || file.isEmpty()));

        String response = contributorService.submitResource(request, file);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

@PutMapping(
        value = "/resources/{id}",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
)
public ResponseEntity<String> updateResource(
        @PathVariable Long id,
        @Valid @RequestPart("resource") ResourceRequest request,
        @RequestPart(value = "file", required = false) MultipartFile file)
        throws IOException {

    String response = contributorService.updateResource(id, request, file);

    return ResponseEntity.ok(response);
}

@DeleteMapping("/resources/{id}")
public ResponseEntity<String> deleteResource(
        @PathVariable Long id) {

    String response = contributorService.deleteResource(id);

    return ResponseEntity.ok(response);
}
@GetMapping("/profile")
public ResponseEntity<ContributorProfileResponse> getMyProfile() {

    ContributorProfileResponse response =
            contributorService.getMyProfile();

    return ResponseEntity.ok(response);
}

@PutMapping("/profile")
public ResponseEntity<ContributorProfileResponse> updateMyProfile(
        @Valid @RequestBody UpdateContributorProfileRequest request) {

    ContributorProfileResponse response =
            contributorService.updateMyProfile(request);

    return ResponseEntity.ok(response);
}
@GetMapping("/notifications")
public ResponseEntity<List<ContributorNotificationResponse>> getMyNotifications() {

    List<ContributorNotificationResponse> response =
            contributorService.getMyNotifications();

    return ResponseEntity.ok(response);
}
@PatchMapping("/notifications/{id}/read")
public ResponseEntity<String> markNotificationAsRead(
        @PathVariable Long id) {

    String response =
            contributorService.markNotificationAsRead(id);

    return ResponseEntity.ok(response);
}
}
