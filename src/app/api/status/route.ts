import { NextResponse } from 'next/server';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const taskId = searchParams.get('taskId');

        if (!taskId) {
            return NextResponse.json({ error: 'Missing taskId' }, { status: 400 });
        }

        const sunoRes = await fetch(`https://api.sunoapi.org/api/v1/generate/record-info?taskId=${taskId}`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${process.env.SUNO_API_KEY}`,
            },
            // Disable caching to get fresh status
            cache: 'no-store'
        });

        const sunoData = await sunoRes.json();

        if (!sunoRes.ok || sunoData.code !== 200) {
            return NextResponse.json(
                { error: sunoData.msg || 'Suno API Status Error' },
                { status: sunoRes.status || 500 }
            );
        }

        // Status can be PENDING, SUCCESS, FIRST_SUCCESS, TEXT_SUCCESS, etc.
        // data structure: 
        // {
        //   status: 'SUCCESS',
        //   response: { sunoData: [ { id, audioUrl, imageUrl, title, ... } ] }
        // }

        const status = sunoData.data?.status || 'PENDING';
        const tracks = sunoData.data?.response?.sunoData || [];

        return NextResponse.json({
            status,
            tracks,
        });
    } catch (err: any) {
        console.error('Status API Error:', err);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
