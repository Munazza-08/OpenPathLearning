package com.sample.openpath.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class WatchHistoryResponse {

    private Long historyId;

    private Long resourceId;

    private String resourceTitle;

    private Double progressPercentage;

    private Long lastPositionSeconds;

    private boolean completed;

    private LocalDateTime lastAccessedAt;
}