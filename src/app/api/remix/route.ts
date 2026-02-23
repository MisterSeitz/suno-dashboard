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
                prompt: prompt || 'Cover this track',
                style: style || 'Acoustic',
                title: title || 'Covered Track',
                model: model || 'V4_5ALL',
                callBackUrl: 'https://localhost:3000/api/webhook',
            };
        } else {
            payload = {
                defaultParamFlag: true, // we want to use custom parameters
                uploadUrl,
                instrumental,
                prompt: prompt || 'Extend this track',
                style: style || 'Same style',
                title: title || 'Extended Track',
                continueAt: continueAtStr ? Number(continueAtStr) : undefined,
                model: model || 'V4_5ALL',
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
