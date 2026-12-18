
package com.sample.openpath.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class LearnerAnalyticsResponse {

    private long totalResourcesTracked;

    private long completedResources;

    private long inProgressResources;

    private double averageProgressPercentage;

    private double completionRate;

    private long totalBookmarks;
}
