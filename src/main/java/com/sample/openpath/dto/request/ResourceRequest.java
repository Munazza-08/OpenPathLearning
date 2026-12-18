
package com.sample.openpath.dto.request;

import java.math.BigDecimal;

import com.sample.openpath.enums.ResourceType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMin;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResourceRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotNull(message = "Topic ID is required")
    private Long topicId;

    @NotNull(message = "Resource type is required")
    private ResourceType resourceType;

    @NotBlank(message = "Language is required")
    private String language;

    @NotBlank(message = "Learning level is required")
    private String learningLevel;

    private String fileUrl;

    @DecimalMin(value = "0.0", inclusive = false,
            message = "File size must be greater than zero")
    private BigDecimal fileSizeMb;

    @DecimalMin(value = "0.0", inclusive = false,
            message = "Minimum speed must be greater than zero")
    private BigDecimal minimumSpeed;
}
