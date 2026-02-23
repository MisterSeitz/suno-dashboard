import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt, style, title, customMode, instrumental, model } = body;

        const payload: any = {
            prompt,
            model: model || 'V4_5ALL',
        };

        if (customMode !== undefined) {
            payload.customMode = customMode;

            if (customMode) {
                payload.style = style || '';
                payload.title = title || '';
                if (instrumental) {
                    payload.instrumental = true;
                } else {
                    // If custom mode & not instrumental, prompt represents lyrics strictly
                    payload.instrumental = false;
                }
            } else {
                payload.instrumental = instrumental || false;
            }
        }

        const sunoRes = await fetch('https://api.sunoapi.org/api/v1/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${process.env.SUNO_API_KEY}`,
            },
            body: JSON.stringify(payload),
        });

        const sunoData = await sunoRes.json();

        if (!sunoRes.ok || sunoData.code !== 200) {
            return NextResponse.json(
                { error: sunoData.msg || 'Suno API Error' },
                { status: sunoRes.status || 500 }
            );
        }

        return NextResponse.json({
            taskId: sunoData.data.taskId,
        });
    } catch (err: any) {
        console.error('Generate API Error:', err);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
