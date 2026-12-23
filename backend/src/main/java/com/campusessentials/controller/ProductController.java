package com.campusessentials.controller;

import com.campusessentials.dto.ProductRequest;
import com.campusessentials.dto.ProductResponse;
import com.campusessentials.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductController {
    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    @Operation(
            summary = "List local products",
            description = "Returns local products. Available at both /api/products and /api/v1/products."
    )
    @GetMapping({"/products", "/v1/products"})
    public List<ProductResponse> findAll() { return service.findAll(); }

    @GetMapping("/v1/products/{id}")
    public ProductResponse findById(@PathVariable Long id) { return service.findById(id); }

    @GetMapping("/v1/products/search")
    public List<ProductResponse> search(@RequestParam String name) { return service.search(name); }

    @GetMapping("/v1/products/category/{category}")
    public List<ProductResponse> findByCategory(@PathVariable String category) {
        return service.findByCategory(category);
    }

    @PostMapping("/v1/products")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponse create(@Valid @RequestBody ProductRequest request) { return service.create(request); }

    @PutMapping("/v1/products/{id}")
    public ProductResponse update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/v1/products/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
