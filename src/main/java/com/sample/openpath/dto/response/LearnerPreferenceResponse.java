package com.sample.openpath.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class LearnerPreferenceResponse {

    private Long preferenceId;

    private String language;

    private String learningLevel;

    private BigDecimal internetSpeed;

    private List<Long> preferredTopicIds;
}