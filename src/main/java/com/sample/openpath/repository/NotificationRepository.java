
package com.sample.openpath.repository;

import com.sample.openpath.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification> findByUserUserIdOrderByNotificationIdDesc(
            Long userId);

    List<Notification> findByUserUserIdAndIsReadFalse(
            Long userId);

    long countByUserUserIdAndIsReadFalse(Long userId);
}
