package com.kamal.studentmentor.dto;

public class UpdateProfileRequestDto {

    private String about;
    private String skills;
    private String linkedinUrl;
    private String experience;

    // getters & setters
    public String getAbout() { return about; }
    public void setAbout(String about) { this.about = about; }

    public String getSkills() { return skills; }
    public void setSkills(String skills) { this.skills = skills; }

    public String getLinkedinUrl() { return linkedinUrl; }
    public void setLinkedinUrl(String linkedinUrl) { this.linkedinUrl = linkedinUrl; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }
}
