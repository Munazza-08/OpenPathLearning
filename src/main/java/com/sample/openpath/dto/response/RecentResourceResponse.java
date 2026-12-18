package com.sample.openpath.dto.response;

import java.time.LocalDateTime;

import com.sample.openpath.enums.ResourceStatus;
import com.sample.openpath.enums.ResourceType;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class RecentResourceResponse {

    private Long resourceId;

    private String title;

    private String topicName;

    private ResourceType resourceType;

    private ResourceStatus status;
}