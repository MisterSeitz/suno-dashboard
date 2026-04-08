import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File | null;
        const prompt = formData.get('prompt') as string;
        const style = formData.get('style') as string;
        const title = formData.get('title') as string;
        const actionType = formData.get('actionType') as string;
        const continueAtStr = formData.get('continueAt') as string;
        const model = formData.get('model') as string;
        const instrumental = formData.get('instrumental') === 'true';

        const activeModel = model || 'V5_5';

        // server-side validation
        const getLimits = (modelId: string) => {
            return {
                prompt: modelId === 'V4' ? 3000 : 5000,
                style: modelId === 'V4' ? 200 : 1000,
                title: (modelId === 'V4' || modelId === 'V4_5ALL') ? 80 : 100
            };
        };

        const limits = getLimits(activeModel);

        if (!style?.trim()) return NextResponse.json({ error: 'Style is required' }, { status: 400 });
        if (!title?.trim()) return NextResponse.json({ error: 'Title is required' }, { status: 400 });
        if (!instrumental && !prompt?.trim()) return NextResponse.json({ error: 'Lyrics are required' }, { status: 400 });

        if (prompt?.length > limits.prompt) return NextResponse.json({ error: `Prompt exceeds limit of ${limits.prompt}` }, { status: 400 });
        if (style?.length > limits.style) return NextResponse.json({ error: `Style exceeds limit of ${limits.style}` }, { status: 400 });
        if (title?.length > limits.title) return NextResponse.json({ error: `Title exceeds limit of ${limits.title}` }, { status: 400 });

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        // Upload to Supabase 'sykopad' bucket
        const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const arrayBuffer = await file.arrayBuffer();
        const fileData = new Uint8Array(arrayBuffer);

        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('sykopad')
            .upload(fileName, fileData, {
                contentType: file.type,
            });

        if (uploadError) {
            console.error('Supabase upload error:', uploadError);
            return NextResponse.json(
                { error: 'Failed to upload audio to storage' },
                { status: 500 }
            );
        }

        // Get the public URL for the uploaded file
        const { data: urlData } = supabase.storage
            .from('sykopad')
            .getPublicUrl(fileName);

        const uploadUrl = urlData.publicUrl;

        // Choose endpoint and payload based on actionType
        const isCover = actionType === 'cover';
        const endpointUrl = isCover
            ? 'https://api.sunoapi.org/api/v1/generate/upload-cover'
            : 'https://api.sunoapi.org/api/v1/generate/upload-extend';

        let payload: any;

        if (isCover) {
            payload = {
                uploadUrl,
                customMode: true,
                instrumental,
                prompt: prompt || '',
                style: style || '',
                title: title || '',
                model: activeModel,
                callBackUrl: 'https://localhost:3000/api/webhook',
            };
        } else {
            payload = {
                defaultParamFlag: true, // we want to use custom parameters
                uploadUrl,
                instrumental,
                prompt: prompt || '',
                style: style || '',
                title: title || '',
                continueAt: continueAtStr ? Number(continueAtStr) : undefined,
                model: activeModel,
                callBackUrl: 'https://localhost:3000/api/webhook',
            };
        }

        const sunoRes = await fetch(endpointUrl, {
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
                { error: sunoData.msg || 'Suno API Extension Error' },
                { status: sunoRes.status || 500 }
            );
        }

        return NextResponse.json({
            taskId: sunoData.data.taskId,
            uploadUrl, // returning just for debug
        });
    } catch (err: any) {
        console.error('Remix API Error:', err);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
