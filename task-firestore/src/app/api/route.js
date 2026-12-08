export function GET() {
    return response.json({ status : 'running...' });
}

export async function POST(request) {
    const data = await request.json();
    return response.json({ message: 'Task received...', tasks: data });
}

