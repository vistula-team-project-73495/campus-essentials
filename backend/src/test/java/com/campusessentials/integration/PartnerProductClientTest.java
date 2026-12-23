package com.campusessentials.integration;

import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.assertEquals;

class PartnerProductClientTest {
    @Test
    void requestsProductsEndpointAndMapsAllProductFields() throws Exception {
        AtomicReference<String> requestMethod = new AtomicReference<>();
        AtomicReference<String> requestPath = new AtomicReference<>();
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/", exchange -> {
            requestMethod.set(exchange.getRequestMethod());
            requestPath.set(exchange.getRequestURI().getPath());
            byte[] response = """
                    [{
                      "id": 41,
                      "name": "Scientific Calculator",
                      "description": "Two-line display",
                      "price": 89.99,
                      "category": "Calculators",
                      "imageUrl": "https://example.edu/calculator.jpg",
                      "stockQuantity": 20
                    }]
                    """.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, response.length);
            try (var body = exchange.getResponseBody()) {
                body.write(response);
            }
        });
        server.start();

        try {
            String baseUrl = "http://127.0.0.1:" + server.getAddress().getPort();
            List<PartnerProductDTO> products = new PartnerProductClient(baseUrl,
                    java.time.Duration.ofSeconds(2), java.time.Duration.ofSeconds(3)).fetchProducts();

            assertEquals("GET", requestMethod.get());
            assertEquals("/api/products", requestPath.get());
            assertEquals(1, products.size());
            PartnerProductDTO product = products.get(0);
            assertEquals(41L, product.id());
            assertEquals("Scientific Calculator", product.name());
            assertEquals("Two-line display", product.description());
            assertEquals(new BigDecimal("89.99"), product.price());
            assertEquals("Calculators", product.category());
            assertEquals("https://example.edu/calculator.jpg", product.imageUrl());
            assertEquals(20, product.stockQuantity());
        } finally {
            server.stop(0);
        }
    }
}
