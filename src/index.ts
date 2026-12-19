import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`heya <@${event.user}>!! welcome to my channel!!`);
    }
});

app.event('member_left_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`bye <@${event.user}>!! :kitty-wave:`);
    }
});

app.message('snep', async ({ message, say }) => {
    if(
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
        await say(`snep!!`);
    }
});

app.message(':cat-lurk:', async ({ message, say }) => {
    if(
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
        await say(`:cat-lurk:`);
    }
});

app.command('/billy-meow', async ({ command, ack, respond }) => {
    await ack();

    await respond(`mrrp!!`);
});

export default { fetch: receiver.fetch };