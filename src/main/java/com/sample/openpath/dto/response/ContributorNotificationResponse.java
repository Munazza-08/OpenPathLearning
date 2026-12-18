package com.sample.openpath.dto.response;

import com.sample.openpath.enums.NotificationType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ContributorNotificationResponse {

    private Long notificationId;
    private Long resourceId;
    private String message;
    private NotificationType notificationType;
    private boolean isRead;
}