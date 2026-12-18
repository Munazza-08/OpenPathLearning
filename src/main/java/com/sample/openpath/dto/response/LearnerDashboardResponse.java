package com.sample.openpath.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class LearnerDashboardResponse {

    private long totalAvailableResources;

    private long totalBookmarks;

    private long totalWatchedResources;

    private List<LearnerResourceResponse> recentlyAccessed;
}