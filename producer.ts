import amqp from 'amqplib';

async function sendMail(){
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        const exchange = 'mail_exchange';
        const routingKey = 'send_mail';
        const message = {
            to: 'marojuajay111@gmail.com',
            from: 'iknowu110125@gmail.com',
            subject: 'Hello from RabbitMQ',
            body: 'This is a test email sent from RabbitMQ.'
        };
        await channel.assertExchange(exchange, 'direct', { durable: true });
        await channel.assertQueue("mail_queue", { durable: false });
        await channel.bindQueue("mail_queue", exchange, routingKey);
        channel.publish(exchange, routingKey, Buffer.from(JSON.stringify(message)));
        console.log('Message sent to RabbitMQ:', message);
        setTimeout(() => {
            connection.close();
        }, 500);
    } catch (error) {
        console.log('Error connecting to RabbitMQ:', error);
    }
}

sendMail();