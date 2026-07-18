const express = require('express');
const client = require('prom-client');

const app = express();

const register = new client.Registry();

client.collectDefaultMetrics({
    register
});

const counter = new client.Counter({
    name: 'app_requests_total',
    help: 'Total HTTP Requests'
});

register.registerMetric(counter);

app.get('/', (req, res) => {

    counter.inc();

    res.send(`
        <h1>Enterprise DevOps Project</h1>

        <h2>Application Running Successfully</h2>

        <p>CI/CD using Jenkins + Docker + Kubernetes</p>
    `);

});

app.get('/health', (req, res) => {

    res.json({
        status: "UP",
        application: "Enterprise DevOps Project"
    });

});

app.get('/metrics', async (req, res) => {

    res.set('Content-Type', register.contentType);

    res.end(await register.metrics());

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server started on port ${PORT}`);

});