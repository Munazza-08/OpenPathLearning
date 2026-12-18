package com.sample.openpath.dto.response;

import com.sample.openpath.enums.ReviewAction;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class ReviewHistoryResponse {

    private Long reviewId;
    private Long resourceId;
    private String resourceTitle;
    private ReviewAction action;
    private String comments;
    private LocalDateTime reviewedAt;
}