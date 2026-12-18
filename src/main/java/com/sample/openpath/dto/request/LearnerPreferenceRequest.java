package com.sample.openpath.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
public class LearnerPreferenceRequest {

    private String language;

    private String learningLevel;

    private BigDecimal internetSpeed;

    private List<Long> preferredTopicIds;
}