package com.orangeglobaltech.website.entity;
import jakarta.persistence.*;
@MappedSuperclass
public abstract class ContentItem {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=180) private String title;
    @Column(nullable=false, unique=true, length=180) private String slug;
    @Column(length=500) private String summary;
    @Column(columnDefinition="TEXT") private String content;
    public Long getId(){return id;} public void setId(Long v){id=v;}
    public String getTitle(){return title;} public void setTitle(String v){title=v;}
    public String getSlug(){return slug;} public void setSlug(String v){slug=v;}
    public String getSummary(){return summary;} public void setSummary(String v){summary=v;}
    public String getContent(){return content;} public void setContent(String v){content=v;}
}
