// BroadcastChannel utility for agnos sync
const CHANNEL_NAME = 'agnos_sync';

export function postEmployeeSyncMessage(type: 'update', payload: { id: string | undefined}) {
    if (typeof window === 'undefined') return;
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.postMessage({ type, payload });
    channel.close();
}

export function subscribeEmployeeSync(callback: (msg: { type: string; payload: { id: string | undefined} }) => void) {
    if (typeof window === 'undefined') return () => { };
    const channel = new BroadcastChannel(CHANNEL_NAME);
    const handler = (event: MessageEvent) => callback(event.data);
    channel.addEventListener('message', handler);
    return () => channel.removeEventListener('message', handler);
}
