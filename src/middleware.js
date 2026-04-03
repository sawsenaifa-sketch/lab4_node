// src/middleware.js

// 1. Logger: Y9ayed kol request todkhol (Method + Path)
export const logger = (req, res, next) => {
    const now = new Date().toISOString();
    console.log(`[${now}] ${req.method} ${req.url}`);
    next(); // Aham star: "3addi el kora" lel middleware elli ba3dou
};

// 2. measureTime: Y9is el wa9t elli khdhah el server bech yjaweb
export const measureTime = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.url} took ${duration}ms`);
    });
    next();
};
