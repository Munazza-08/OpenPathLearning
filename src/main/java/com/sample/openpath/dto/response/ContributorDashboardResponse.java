package com.sample.openpath.dto.response;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ContributorDashboardResponse {

    private long totalResources;

    private long pendingReview;

    private long published;

    private long changesRequested;

    private long rejected;

    private List<RecentResourceResponse> recentSubmissions;
}