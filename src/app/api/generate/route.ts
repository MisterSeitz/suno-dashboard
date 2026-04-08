import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt, style, title, customMode, instrumental, model } = body;

        const activeModel = model || 'V5_5';

        // server-side validation
        const getLimits = (modelId: string, isCustom: boolean) => {
            if (!isCustom) return { prompt: 500, style: 0, title: 0 };
            return {
                prompt: modelId === 'V4' ? 3000 : 5000,
                style: modelId === 'V4' ? 200 : 1000,
                title: (modelId === 'V4' || modelId === 'V4_5ALL') ? 80 : 100
            };
        };

        const limits = getLimits(activeModel, !!customMode);

        if (customMode) {
            if (!style?.trim()) return NextResponse.json({ error: 'Style is required in Custom Mode' }, { status: 400 });
            if (!title?.trim()) return NextResponse.json({ error: 'Title is required in Custom Mode' }, { status: 400 });
            if (!instrumental && !prompt?.trim()) return NextResponse.json({ error: 'Lyrics are required' }, { status: 400 });
            
            if (prompt?.length > limits.prompt) return NextResponse.json({ error: `Prompt exceeds limit of ${limits.prompt}` }, { status: 400 });
            if (style?.length > limits.style) return NextResponse.json({ error: `Style exceeds limit of ${limits.style}` }, { status: 400 });
            if (title?.length > limits.title) return NextResponse.json({ error: `Title exceeds limit of ${limits.title}` }, { status: 400 });
        } else {
            if (!prompt?.trim()) return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
            if (prompt?.length > limits.prompt) return NextResponse.json({ error: `Prompt exceeds limit of ${limits.prompt}` }, { status: 400 });
        }

        const payload: any = {
            prompt,
            model: activeModel,
            customMode: !!customMode,
            instrumental: !!instrumental,
            style: customMode ? (style || '') : '',
            title: customMode ? (title || '') : ''
        };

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
