
package com.sample.openpath.dto.response;

import com.sample.openpath.enums.ResourceStatus;
import com.sample.openpath.enums.ResourceType;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@AllArgsConstructor
public class ReviewerResourceDetailsResponse {

    private Long resourceId;
    private String title;
    private String topicName;
    private String contributorName;
    private String contributorEmail;
    private ResourceType resourceType;
    private String language;
    private String learningLevel;
    private String fileUrl;
    private BigDecimal fileSizeMb;
    private BigDecimal minimumSpeed;
    private ResourceStatus status;
}
