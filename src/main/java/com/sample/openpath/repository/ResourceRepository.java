
package com.sample.openpath.repository;

import com.sample.openpath.model.Resource;

import com.sample.openpath.enums.ResourceStatus;
import com.sample.openpath.enums.ResourceType;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ResourceRepository extends JpaRepository<Resource, Long> {

    List<Resource> findByStatus(ResourceStatus status);

    List<Resource> findByContributorUserId(Long userId);

    List<Resource> findByTopicTopicIdAndStatus(
            Long topicId, ResourceStatus status);

    List<Resource> findByLanguageAndLearningLevelAndStatus(
            String language,
            String learningLevel,
            ResourceStatus status
    );
    long countByContributorUserId(Long userId);

    long countByContributorUserIdAndStatus(
            Long userId,
            ResourceStatus status
    );

    List<Resource> findTop5ByContributorUserIdOrderByResourceIdDesc(
            Long userId
    );
    List<Resource> findByStatusOrderByResourceIdDesc(ResourceStatus status);
    List<Resource> findByStatusAndTitleContainingIgnoreCase(
            ResourceStatus status, String title
    );
    @Query("""
    	    SELECT r FROM Resource r
    	    WHERE r.status = :status
    	    AND (:keyword IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
    	    AND (:topicId IS NULL OR r.topic.topicId = :topicId)
    	    AND (:language IS NULL OR LOWER(r.language) = LOWER(:language))
    	    AND (:learningLevel IS NULL OR LOWER(r.learningLevel) = LOWER(:learningLevel))
    	    AND (:resourceType IS NULL OR r.resourceType = :resourceType)
    	    ORDER BY r.resourceId DESC
    	""")
    	List<Resource> searchAndFilterResources(
    	        @Param("status") ResourceStatus status,
    	        @Param("keyword") String keyword,
    	        @Param("topicId") Long topicId,
    	        @Param("language") String language,
    	        @Param("learningLevel") String learningLevel,
    	        @Param("resourceType") ResourceType resourceType
    	);
    long countByStatus(ResourceStatus status);
    
}
