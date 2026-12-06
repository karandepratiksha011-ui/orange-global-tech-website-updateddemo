package com.orangeglobaltech.website.controller;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.orangeglobaltech.website.entity.*;
import com.orangeglobaltech.website.repository.*;

@RestController
public class ContentController {
    private final ServiceItemRepository services;
    private final IndustryItemRepository industries;
    private final InsightItemRepository insights;
    public ContentController(ServiceItemRepository services, IndustryItemRepository industries, InsightItemRepository insights) {
        this.services=services; this.industries=industries; this.insights=insights;
    }
    @GetMapping("/api/services") public List<ServiceItem> services(){return services.findAll();}
    @PostMapping("/api/admin/services") public ServiceItem addService(@RequestBody ServiceItem x){return services.save(x);}
    @PutMapping("/api/admin/services/{id}")
    public ResponseEntity<ServiceItem> updateServiceItem(@PathVariable Long id, @RequestBody ServiceItem x) {
        var found = services.findById(id);
        if (found.isEmpty()) return ResponseEntity.notFound().build();
        ServiceItem old = found.get();
        old.setTitle(x.getTitle()); old.setSlug(x.getSlug()); old.setSummary(x.getSummary()); old.setContent(x.getContent());
        return ResponseEntity.ok(services.save(old));
    }
    @DeleteMapping("/api/admin/services/{id}") public ResponseEntity<Void> deleteService(@PathVariable Long id){services.deleteById(id);return ResponseEntity.noContent().build();}

    @GetMapping("/api/industries") public List<IndustryItem> industries(){return industries.findAll();}
    @PostMapping("/api/admin/industries") public IndustryItem addIndustry(@RequestBody IndustryItem x){return industries.save(x);}
    @PutMapping("/api/admin/industries/{id}")
    public ResponseEntity<IndustryItem> updateIndustryItem(@PathVariable Long id, @RequestBody IndustryItem x) {
        var found = industries.findById(id);
        if (found.isEmpty()) return ResponseEntity.notFound().build();
        IndustryItem old = found.get();
        old.setTitle(x.getTitle()); old.setSlug(x.getSlug()); old.setSummary(x.getSummary()); old.setContent(x.getContent());
        return ResponseEntity.ok(industries.save(old));
    }
    @DeleteMapping("/api/admin/industries/{id}") public ResponseEntity<Void> deleteIndustry(@PathVariable Long id){industries.deleteById(id);return ResponseEntity.noContent().build();}

    @GetMapping("/api/insights") public List<InsightItem> insights(){return insights.findAll();}
    @PostMapping("/api/admin/insights") public InsightItem addInsight(@RequestBody InsightItem x){return insights.save(x);}
    @PutMapping("/api/admin/insights/{id}")
    public ResponseEntity<InsightItem> updateInsightItem(@PathVariable Long id, @RequestBody InsightItem x) {
        var found = insights.findById(id);
        if (found.isEmpty()) return ResponseEntity.notFound().build();
        InsightItem old = found.get();
        old.setTitle(x.getTitle()); old.setSlug(x.getSlug()); old.setSummary(x.getSummary()); old.setContent(x.getContent());
        return ResponseEntity.ok(insights.save(old));
    }
    @DeleteMapping("/api/admin/insights/{id}") public ResponseEntity<Void> deleteInsight(@PathVariable Long id){insights.deleteById(id);return ResponseEntity.noContent().build();}
}
