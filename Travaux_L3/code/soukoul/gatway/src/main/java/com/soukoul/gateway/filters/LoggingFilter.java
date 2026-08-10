// gateway/src/main/java/com/soukoul/gateway/filters/LoggingFilter.java
package com.soukoul.gateway.filters;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.UUID;

@Component
public class LoggingFilter implements GlobalFilter, Ordered {

    private static final Logger logger = LoggerFactory.getLogger(LoggingFilter.class);

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        String requestId = UUID.randomUUID().toString();
        ServerHttpRequest request = exchange.getRequest();
        
        // Ajouter un ID de requête
        ServerWebExchange modifiedExchange = exchange.mutate()
                .request(request.mutate()
                        .header("X-Request-ID", requestId)
                        .build())
                .build();
        
        long startTime = System.currentTimeMillis();
        
        logger.info("🔀 Gateway Request: {} {} - ID: {}",
                request.getMethod(),
                request.getURI(),
                requestId);
        
    return chain.filter(modifiedExchange)
        .doOnError(t -> {
            long duration = System.currentTimeMillis() - startTime;
            logger.error("❌ Gateway Error: {} - Duration: {}ms - Error: {}",
                request.getURI(), duration, t.getMessage());
        })
        .doOnSuccess(v -> {
            long duration = System.currentTimeMillis() - startTime;
            logger.info("✅ Gateway Response: {} - Status: {} - Duration: {}ms",
                request.getURI(),
                modifiedExchange.getResponse().getStatusCode(),
                duration);
        });
    }

    @Override
    public int getOrder() {
        return Ordered.HIGHEST_PRECEDENCE;
    }
}