
package com.sample.openpath.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ReviewerDashboardResponse {

    private long pendingResources;

    private long approvedResources;

    private long changesRequestedResources;

    private long rejectedResources;

    private long totalReviewedResources;
}
