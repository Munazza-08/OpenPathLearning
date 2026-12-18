package com.sample.openpath.dto.request;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WatchHistoryRequest {

    @DecimalMin("0.0")
    @DecimalMax("100.0")
    private Double progressPercentage;

    @Min(0)
    private Long lastPositionSeconds;

    private Boolean completed;
}