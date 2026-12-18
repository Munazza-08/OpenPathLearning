package com.sample.openpath.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class LearnerRecommendationResponse {

    private LearnerResourceResponse resource;

    private String recommendationReason;
}