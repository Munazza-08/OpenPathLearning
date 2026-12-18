package com.sample.openpath.dto.response;

import com.sample.openpath.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ContributorProfileResponse {

    private Long userId;
    private String name;
    private String email;
    private Role role;
}