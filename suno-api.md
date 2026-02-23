\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Generate Suno AI Music

This is the key endpoint in the Suno API. Each request returns exactly 2 songs.

\* Stream URL: Available in 30-40 seconds.  
\* Downloadable song URL: Ready in 2-3 minutes.

Concurrency limit: 20 requests every 10 seconds. Exceeding this will result in request rejection. Please review the parameters carefully to ensure proper use.

\#\#\# Parameter Usage Guide

\* When customMode is true (Custom Mode):  
  \* If instrumental is true: style and title are required  
  \* If instrumental is false: style, prompt, and title are required  
  \* Prompt length limit:  
    \* For V4 model: 3000 characters  
    \* For V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL and V5 models: 5000 characters  
  \* Style length limit:  
    \* For V4 model: 200 characters  
    \* For V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL and V5 models: 1000 characters  
  \* Title length limit:  
    \* For V4 and V4\\\_5ALL model: 80 characters  
    \* For V4\\\_5, V4\\\_5PLUS and V5 models: 100 characters  
\* When customMode is false (Non-custom Mode):  
  \* Only prompt is required regardless of instrumental setting  
  \* prompt length limit: 500 characters  
  \* Other parameters should be left empty

\#\#\# Developer Notes

1\. Recommendation for First-Time Users: Start with customMode: false and instrumental: false, and only provide a prompt. This is the simplest setup to quickly test the API and experience the results.  
2\. Generated files are retained for 15 days before being deleted  
3\. Ensure all required fields are provided based on the customMode and instrumental settings to avoid errors  
4\. Respect the character limits for prompt, style, and title to ensure successful processing  
5\. Callback process has three stages: text (text generation), first (first track complete), complete (all tracks complete)  
6\. You can use the Get Music Generation Details endpoint to actively check task status instead of waiting for callbacks

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json post /api/v1/generate  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/generate:  
    post:  
      summary: Generate Music  
      operationId: generate-music  
      requestBody:  
        required: true  
        content:  
          application/json:  
            schema:  
              type: object  
              required:  
                \- customMode  
                \- instrumental  
                \- callBackUrl  
                \- model  
              properties:  
                prompt:  
                  type: string  
                  description: \>-  
                    A description of the desired audio content.  

                    \- In Custom Mode (\`customMode: true\`): Required if  
                    \`instrumental\` is \`false\`. The prompt will be strictly used  
                    as the lyrics and sung in the generated track. Character  
                    limits by model:    
                      \- \*\*V4\*\*: Maximum 3000 characters    
                      \- \*\*V4\_5, V4\_5PLUS, V4\_5ALL & V5\*\*: Maximum 5000 characters    
                      Example: "A calm and relaxing piano track with soft melodies"    
                    \- In Non-custom Mode (\`customMode: false\`): Always required.  
                    The prompt serves as the core idea, and lyrics will be  
                    automatically generated based on it (not strictly matching  
                    the input). Maximum 500 characters.    
                      Example: "A short relaxing piano tune"  
                  example: A calm and relaxing piano track with soft melodies  
                style:  
                  type: string  
                  description: \>-  
                    The music style or genre for the audio.  

                    \- Required in Custom Mode (\`customMode: true\`). Examples:  
                    "Jazz", "Classical", "Electronic".   
                      \- For V4 model: Max length: 200 characters.   
                      \- For V4\_5, V4\_5PLUS, V4\_5ALL and V5 models: Max length: 1000 characters.    
                      Example: "Classical"    
                    \- In Non-custom Mode (\`customMode: false\`): Leave empty.  
                  example: Classical  
                title:  
                  type: string  
                  description: \>-  
                    The title of the generated music track.  

                    \- Required in Custom Mode (\`customMode: true\`). Character  
                    limits by model:    
                      \- \*\*V4 & V4\_5ALL\*\*: Maximum 80 characters    
                      \- \*\*V4\_5, V4\_5PLUS & V5\*\*: Maximum 100 characters    
                      Example: "Peaceful Piano Meditation"    
                    \- In Non-custom Mode (\`customMode: false\`): Leave empty.  
                  example: Peaceful Piano Meditation  
                customMode:  
                  type: boolean  
                  description: \>-  
                    Enables Custom Mode for advanced audio generation  
                    settings.  

                    \- Set to \`true\` to use Custom Mode (requires \`style\` and  
                    \`title\`; \`prompt\` required if \`instrumental\` is \`false\`).  
                    The prompt will be strictly used as lyrics if \`instrumental\`  
                    is \`false\`.  

                    \- Set to \`false\` for Non-custom Mode (only \`prompt\` is  
                    required). Lyrics will be auto-generated based on the  
                    prompt.  
                  example: true  
                instrumental:  
                  type: boolean  
                  description: \>-  
                    Determines if the audio should be instrumental (no  
                    lyrics).  

                    \- In Custom Mode (\`customMode: true\`):    
                      \- If \`true\`: Only \`style\` and \`title\` are required.    
                      \- If \`false\`: \`style\`, \`title\`, and \`prompt\` are required (with \`prompt\` used as the exact lyrics).    
                    \- In Non-custom Mode (\`customMode: false\`): No impact on  
                    required fields (\`prompt\` only). Lyrics are auto-generated  
                    if \`instrumental\` is \`false\`.  
                  example: true  
                personaId:  
                  type: string  
                  description: \>-  
                    Only available when Custom Mode (\`customMode: true\`) is  
                    enabled. Persona ID to apply to the generated music.  
                    Optional. Use this to apply a specific persona style to your  
                    music generation. 

                    To generate a persona ID, use the \[Generate  
                    Persona\](https://docs.sunoapi.org/suno-api/generate-persona)  
                    endpoint to create a personalized music Persona based on  
                    generated music.  
                  example: persona\_123  
                model:  
                  type: string  
                  description: |-  
                    The model version to use for audio generation.     
                    \- Available options:    
                      \- \*\*\`V5\`\*\*: Superior musical expression, faster generation.    
                      \- \*\*\`V4\_5PLUS\`\*\*: V4.5+ is richer sound, new ways to create, max 8 min.    
                      \- \*\*\`V4\_5ALL\`\*\*: V4.5-all is better song structure, max 8 min.    
                      \- \*\*\`V4\_5\`\*\*: Superior genre blending with smarter prompts and faster output, up to 8 minutes.    
                      \- \*\*\`V4\`\*\*: Best audio quality with refined song structure, up to 4 minutes.  
                  enum:  
                    \- V4  
                    \- V4\_5  
                    \- V4\_5PLUS  
                    \- V4\_5ALL  
                    \- V5  
                  example: V4\_5ALL  
                negativeTags:  
                  type: string  
                  description: \>-  
                    Music styles or traits to exclude from the generated  
                    audio.  

                    \- Optional. Use to avoid specific styles.    
                      Example: "Heavy Metal, Upbeat Drums"  
                  example: Heavy Metal, Upbeat Drums  
                vocalGender:  
                  type: string  
                  description: Preferred vocal gender for generated vocals. Optional.  
                  enum:  
                    \- m  
                    \- f  
                  example: m  
                styleWeight:  
                  type: number  
                  description: Weight of the provided style guidance. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                weirdnessConstraint:  
                  type: number  
                  description: Constraint on creative deviation/novelty. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                audioWeight:  
                  type: number  
                  description: \>-  
                    Weight of the input audio influence (where applicable).  
                    Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                callBackUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL to receive task completion notifications when music  
                    generation is complete.

                    For detailed callback format and implementation guide, see  
                    \[Music Generation  
                    Callbacks\](https://docs.sunoapi.org/suno-api/generate-music-callbacks)

                    \- Alternatively, you can use the get music generation  
                    details endpoint to poll task status  
                  example: https://api.example.com/callback  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- $ref: '\#/components/schemas/ApiResponse'  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID for tracking task status  
                            example: 5c79\*\*\*\*be8e  
        '500':  
          $ref: '\#/components/responses/Error'  
      callbacks:  
        audioGenerated:  
          '{request.body\#/callBackUrl}':  
            post:  
              description: \>-  
                System will call this callback when audio generation is  
                complete.

                \#\#\# Callback Example

                \`\`\`json

                {  
                  "code": 200,  
                  "msg": "All generated successfully.",  
                  "data": {  
                    "callbackType": "complete",  
                    "task\_id": "2fac\*\*\*\*9f72",  
                    "data": \[  
                      {  
                        "id": "8551\*\*\*\*662c",  
                        "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "prompt": "\[Verse\] Night city lights shining bright",  
                        "model\_name": "chirp-v3-5",  
                        "title": "Iron Man",  
                        "tags": "electrifying, rock",  
                        "createTime": "2025-01-01 00:00:00",  
                        "duration": 198.44  
                      },  
                      {  
                        "id": "bd15\*\*\*\*1873",  
                        "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "prompt": "\[Verse\] Night city lights shining bright",  
                        "model\_name": "chirp-v3-5",  
                        "title": "Iron Man",  
                        "tags": "electrifying, rock",  
                        "createTime": "2025-01-01 00:00:00",  
                        "duration": 228.28  
                      }  
                    \]  
                  }  
                }

                \`\`\`  
              requestBody:  
                content:  
                  application/json:  
                    schema:  
                      type: object  
                      properties:  
                        code:  
                          type: integer  
                          description: Status code  
                          example: 200  
                        msg:  
                          type: string  
                          description: Response message  
                          example: All generated successfully  
                        data:  
                          type: object  
                          properties:  
                            callbackType:  
                              type: string  
                              description: \>-  
                                Callback type: text (text generation complete),  
                                first (first track complete), complete (all  
                                tracks complete)  
                              enum:  
                                \- text  
                                \- first  
                                \- complete  
                            task\_id:  
                              type: string  
                              description: Task ID  
                            data:  
                              type: array  
                              items:  
                                type: object  
                                properties:  
                                  id:  
                                    type: string  
                                    description: Audio unique identifier (audioId)  
                                  audio\_url:  
                                    type: string  
                                    description: Audio file URL  
                                  source\_audio\_url:  
                                    type: string  
                                    description: Original audio file URL  
                                  stream\_audio\_url:  
                                    type: string  
                                    description: Streaming audio URL  
                                  source\_stream\_audio\_url:  
                                    type: string  
                                    description: Original streaming audio URL  
                                  image\_url:  
                                    type: string  
                                    description: Cover image URL  
                                  source\_image\_url:  
                                    type: string  
                                    description: Original cover image URL  
                                  prompt:  
                                    type: string  
                                    description: Generation prompt/lyrics  
                                  model\_name:  
                                    type: string  
                                    description: Model name used  
                                  title:  
                                    type: string  
                                    description: Music title  
                                  tags:  
                                    type: string  
                                    description: Music tags  
                                  createTime:  
                                    type: string  
                                    description: Creation time  
                                    format: date-time  
                                  duration:  
                                    type: number  
                                    description: Audio duration (seconds)  
              responses:  
                '200':  
                  description: Callback received successfully  
components:  
  schemas:  
    ApiResponse:  
      type: object  
      properties:  
        code:  
          type: integer  
          description: |-  
            \# Status Codes

            \- ✅ 200 \- Request successful  
            \- ⚠️ 400 \- Invalid parameters  
            \- ⚠️ 401 \- Unauthorized access  
            \- ⚠️ 404 \- Invalid request method or path  
            \- ⚠️ 405 \- Rate limit exceeded  
            \- ⚠️ 413 \- Theme or prompt too long  
            \- ⚠️ 429 \- Insufficient credits  
            \- ⚠️ 430 \- Your call frequency is too high. Please try again later.   
            \- ⚠️ 455 \- System maintenance  
            \- ❌ 500 \- Server error  
          example: 200  
          enum:  
            \- 200  
            \- 400  
            \- 401  
            \- 404  
            \- 405  
            \- 413  
            \- 429  
            \- 430  
            \- 455  
            \- 500  
        msg:  
          type: string  
          description: Error message when code \!= 200  
          example: success  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Music Generation Callbacks

\> When music generation tasks are completed, the system will send results to your provided callback URL via POST request

When you submit a task to the Music Generation API, you can use the \`callBackUrl\` parameter to set a callback URL. When the task is completed, the system will automatically push the results to your specified address.

\#\# Callback Mechanism Overview

\<Info\>  
  The callback mechanism eliminates the need to poll the API for task status. The system will proactively push task completion results to your server.  
\</Info\>

\#\#\# Callback Timing

The system will send callback notifications in the following situations:

\* Music generation task completed successfully  
\* Music generation task failed  
\* Errors occurred during task processing

\#\#\# Callback Method

\* \*\*HTTP Method\*\*: POST  
\* \*\*Content Type\*\*: application/json  
\* \*\*Timeout Setting\*\*: 15 seconds

\#\# Callback Request Format

When the task is completed, the system will send a POST request to your \`callBackUrl\` in the following format:

\<CodeGroup\>  
  \`\`\`json Success Callback theme={null}  
  {  
    "code": 200,  
    "msg": "All generated successfully.",  
    "data": {  
      "callbackType": "complete",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": \[  
        {  
          "id": "8551\*\*\*\*662c",  
          "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "prompt": "\[Verse\] Night city lights shining bright",  
          "model\_name": "chirp-v3-5",  
          "title": "Iron Man",  
          "tags": "electrifying, rock",  
          "createTime": "2025-01-01 00:00:00",  
          "duration": 198.44  
        },  
        {  
          "id": "bd15\*\*\*\*1873",  
          "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "prompt": "\[Verse\] Night city lights shining bright",  
          "model\_name": "chirp-v3-5",  
          "title": "Iron Man",  
          "tags": "electrifying, rock",  
          "createTime": "2025-01-01 00:00:00",  
          "duration": 228.28  
        }  
      \]  
    }  
  }  
  \`\`\`

  \`\`\`json Failure Callback theme={null}  
  {  
    "code": 400,  
    "msg": "Music generation failed",  
    "data": {  
      "callbackType": "error",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": null  
    }  
  }  
  \`\`\`  
\</CodeGroup\>

\#\# Status Code Description

\<ParamField path="code" type="integer" required\>  
  Callback status code indicating task processing result:

  | Status Code | Description                                            |  
  | \----------- | \------------------------------------------------------ |  
  | 200         | Success \- Music generation completed                   |  
  | 400         | Bad Request \- Parameter error, content violation, etc. |  
  | 451         | Download Failed \- Unable to download related files     |  
  | 500         | Server Error \- Please try again later                  |  
\</ParamField\>

\<ParamField path="msg" type="string" required\>  
  Status message providing detailed status description  
\</ParamField\>

\<ParamField path="data.callbackType" type="string" required\>  
  Callback type indicating the current callback stage:

  \* \`text\`: Text generation completed  
  \* \`first\`: First music track completed  
  \* \`complete\`: All music tracks completed  
  \* \`error\`: Task failed  
\</ParamField\>

\<ParamField path="data.task\_id" type="string" required\>  
  Task ID, consistent with the taskId returned when you submitted the task  
\</ParamField\>

\<ParamField path="data.data" type="array"\>  
  Music generation result information, returned on success  
\</ParamField\>

\<ParamField path="data.data\[\].id" type="string"\>  
  Music unique identifier  
\</ParamField\>

\<ParamField path="data.data\[\].audio\_url" type="string"\>  
  Generated audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_audio\_url" type="string"\>  
  Original audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].stream\_audio\_url" type="string"\>  
  Streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_stream\_audio\_url" type="string"\>  
  Original streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].image\_url" type="string"\>  
  Cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_image\_url" type="string"\>  
  Original cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].prompt" type="string"\>  
  Generation prompt/lyrics  
\</ParamField\>

\<ParamField path="data.data\[\].model\_name" type="string"\>  
  Model name used  
\</ParamField\>

\<ParamField path="data.data\[\].title" type="string"\>  
  Music title  
\</ParamField\>

\<ParamField path="data.data\[\].tags" type="string"\>  
  Music tags  
\</ParamField\>

\<ParamField path="data.data\[\].createTime" type="string"\>  
  Creation time  
\</ParamField\>

\<ParamField path="data.data\[\].duration" type="number"\>  
  Audio duration (seconds)  
\</ParamField\>

\#\# Callback Reception Examples

Here are example codes for receiving callbacks in popular programming languages:

\<Tabs\>  
  \<Tab title="Node.js"\>  
    \`\`\`javascript  theme={null}  
    const express \= require('express');  
    const app \= express();

    app.use(express.json());

    app.post('/generate-music-callback', (req, res) \=\> {  
      const { code, msg, data } \= req.body;  
        
      console.log('Received music generation callback:', {  
        taskId: data.task\_id,  
        callbackType: data.callbackType,  
        status: code,  
        message: msg  
      });  
        
      if (code \=== 200\) {  
        // Task completed successfully  
        console.log('Music generation completed');  
        const musicData \= data.data || \[\];  
          
        console.log(\`Generated ${musicData.length} music tracks:\`);  
        musicData.forEach((music, index) \=\> {  
          console.log(\`Music ${index \+ 1}:\`);  
          console.log(\`  Title: ${music.title}\`);  
          console.log(\`  Duration: ${music.duration} seconds\`);  
          console.log(\`  Tags: ${music.tags}\`);  
          console.log(\`  Audio URL: ${music.audio\_url}\`);  
          console.log(\`  Cover URL: ${music.image\_url}\`);  
        });  
          
        // Process generated music  
        // Can download audio files, save locally, etc.  
          
      } else {  
        // Task failed  
        console.log('Music generation failed:', msg);  
          
        // Handle failure cases...  
        if (code \=== 400\) {  
          console.log('Parameter error or content violation');  
        } else if (code \=== 451\) {  
          console.log('File download failed');  
        } else if (code \=== 500\) {  
          console.log('Server internal error');  
        }  
      }  
        
      // Return 200 status code to confirm callback received  
      res.status(200).json({ status: 'received' });  
    });

    app.listen(3000, () \=\> {  
      console.log('Callback server running on port 3000');  
    });  
    \`\`\`  
  \</Tab\>

  \<Tab title="Python"\>  
    \`\`\`python  theme={null}  
    from flask import Flask, request, jsonify  
    import requests

    app \= Flask(\_\_name\_\_)

    @app.route('/generate-music-callback', methods=\['POST'\])  
    def handle\_callback():  
        data \= request.json  
          
        code \= data.get('code')  
        msg \= data.get('msg')  
        callback\_data \= data.get('data', {})  
        task\_id \= callback\_data.get('task\_id')  
        callback\_type \= callback\_data.get('callbackType')  
        music\_data \= callback\_data.get('data', \[\])  
          
        print(f"Received music generation callback: {task\_id}, type: {callback\_type}, status: {code}, message: {msg}")  
          
        if code \== 200:  
            \# Task completed successfully  
            print("Music generation completed")  
              
            print(f"Generated {len(music\_data)} music tracks:")  
            for i, music in enumerate(music\_data):  
                print(f"Music {i \+ 1}:")  
                print(f"  Title: {music.get('title')}")  
                print(f"  Duration: {music.get('duration')} seconds")  
                print(f"  Tags: {music.get('tags')}")  
                print(f"  Audio URL: {music.get('audio\_url')}")  
                print(f"  Cover URL: {music.get('image\_url')}")  
                  
                \# Download audio file example  
                try:  
                    audio\_url \= music.get('audio\_url')  
                    if audio\_url:  
                        response \= requests.get(audio\_url)  
                        if response.status\_code \== 200:  
                            filename \= f"generated\_music\_{task\_id}\_{i \+ 1}.mp3"  
                            with open(filename, "wb") as f:  
                                f.write(response.content)  
                            print(f"Audio saved as {filename}")  
                except Exception as e:  
                    print(f"Audio download failed: {e}")  
                      
        else:  
            \# Task failed  
            print(f"Music generation failed: {msg}")  
              
            \# Handle failure cases...  
            if code \== 400:  
                print("Parameter error or content violation")  
            elif code \== 451:  
                print("File download failed")  
            elif code \== 500:  
                print("Server internal error")  
          
        \# Return 200 status code to confirm callback received  
        return jsonify({'status': 'received'}), 200

    if \_\_name\_\_ \== '\_\_main\_\_':  
        app.run(host='0.0.0.0', port=3000)  
    \`\`\`  
  \</Tab\>

  \<Tab title="PHP"\>  
    \`\`\`php  theme={null}  
    \<?php  
    header('Content-Type: application/json');

    // Get POST data  
    $input \= file\_get\_contents('php://input');  
    $data \= json\_decode($input, true);

    $code \= $data\['code'\] ?? null;  
    $msg \= $data\['msg'\] ?? '';  
    $callbackData \= $data\['data'\] ?? \[\];  
    $taskId \= $callbackData\['task\_id'\] ?? '';  
    $callbackType \= $callbackData\['callbackType'\] ?? '';  
    $musicData \= $callbackData\['data'\] ?? \[\];

    error\_log("Received music generation callback: $taskId, type: $callbackType, status: $code, message: $msg");

    if ($code \=== 200\) {  
        // Task completed successfully  
        error\_log("Music generation completed");  
          
        error\_log("Generated " . count($musicData) . " music tracks:");  
        foreach ($musicData as $index \=\> $music) {  
            error\_log("Music " . ($index \+ 1\) . ":");  
            error\_log("  Title: " . ($music\['title'\] ?? ''));  
            error\_log("  Duration: " . ($music\['duration'\] ?? 0\) . " seconds");  
            error\_log("  Tags: " . ($music\['tags'\] ?? ''));  
            error\_log("  Audio URL: " . ($music\['audio\_url'\] ?? ''));  
            error\_log("  Cover URL: " . ($music\['image\_url'\] ?? ''));  
              
            // Download audio file example  
            try {  
                $audioUrl \= $music\['audio\_url'\] ?? '';  
                if ($audioUrl) {  
                    $audioContent \= file\_get\_contents($audioUrl);  
                    if ($audioContent \!== false) {  
                        $filename \= "generated\_music\_{$taskId}\_" . ($index \+ 1\) . ".mp3";  
                        file\_put\_contents($filename, $audioContent);  
                        error\_log("Audio saved as $filename");  
                    }  
                }  
            } catch (Exception $e) {  
                error\_log("Audio download failed: " . $e-\>getMessage());  
            }  
        }  
          
    } else {  
        // Task failed  
        error\_log("Music generation failed: $msg");  
          
        // Handle failure cases...  
        if ($code \=== 400\) {  
            error\_log("Parameter error or content violation");  
        } elseif ($code \=== 451\) {  
            error\_log("File download failed");  
        } elseif ($code \=== 500\) {  
            error\_log("Server internal error");  
        }  
    }

    // Return 200 status code to confirm callback received  
    http\_response\_code(200);  
    echo json\_encode(\['status' \=\> 'received'\]);  
    ?\>  
    \`\`\`  
  \</Tab\>  
\</Tabs\>

\#\# Best Practices

\<Tip\>  
  \#\#\# Callback URL Configuration Recommendations

  1\. \*\*Use HTTPS\*\*: Ensure your callback URL uses HTTPS protocol for secure data transmission  
  2\. \*\*Verify Source\*\*: Verify the legitimacy of the request source in callback processing  
  3\. \*\*Idempotent Processing\*\*: The same taskId may receive multiple callbacks, ensure processing logic is idempotent  
  4\. \*\*Quick Response\*\*: Callback processing should return a 200 status code as quickly as possible to avoid timeout  
  5\. \*\*Asynchronous Processing\*\*: Complex business logic should be processed asynchronously to avoid blocking callback response  
  6\. \*\*Audio Processing\*\*: Audio download and processing should be done in asynchronous tasks to avoid blocking callback response  
\</Tip\>

\<Warning\>  
  \#\#\# Important Reminders

  \* Callback URL must be a publicly accessible address  
  \* Server must respond within 15 seconds, otherwise it will be considered a timeout  
  \* If 3 consecutive retries fail, the system will stop sending callbacks  
  \* Please ensure the stability of callback processing logic to avoid callback failures due to exceptions  
  \* Generated audio URLs may have time limits, recommend downloading and saving promptly  
  \* Pay attention to content policy compliance to avoid generation failures due to policy violations  
\</Warning\>

\#\# Troubleshooting

If you do not receive callback notifications, please check the following:

\<AccordionGroup\>  
  \<Accordion title="Network Connection Issues"\>  
    \* Confirm that the callback URL is accessible from the public network  
    \* Check firewall settings to ensure inbound requests are not blocked  
    \* Verify that domain name resolution is correct  
  \</Accordion\>

  \<Accordion title="Server Response Issues"\>  
    \* Ensure the server returns HTTP 200 status code within 15 seconds  
    \* Check server logs for error messages  
    \* Verify that the interface path and HTTP method are correct  
  \</Accordion\>

  \<Accordion title="Content Format Issues"\>  
    \* Confirm that the received POST request body is in JSON format  
    \* Check that Content-Type is application/json  
    \* Verify that JSON parsing is correct  
  \</Accordion\>

  \<Accordion title="Audio Processing Issues"\>  
    \* Confirm that audio URLs are accessible  
    \* Check audio download permissions and network connections  
    \* Verify audio save paths and permissions  
    \* Note whether audio content complies with content policies  
  \</Accordion\>  
\</AccordionGroup\>

\#\# Alternative Solution

If you cannot use the callback mechanism, you can also use polling:

\<Card title="Poll Query Results" icon="radar" href="/suno-api/get-music-generation-details"\>  
  Use the get music generation details endpoint to regularly query task status. We recommend querying every 30 seconds.  
\</Card\>

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Extend Music

\> Extend or modify existing music tracks.

\#\#\# Parameter Usage Guide

\* When defaultParamFlag is true (Custom Parameters):  
  \* prompt, style, title and continueAt are required  
  \* Prompt length limit:  
    \* For V4 model: 3000 characters  
    \* For V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL and V5 models: 5000 characters  
  \* Style length limit:  
    \* For V4 model: 200 characters  
    \* For V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL and V5 models: 1000 characters  
  \* Title length limit:  
    \* For V4 and V4\\\_5ALL model: 80 characters  
    \* For V4\\\_5, V4\\\_5PLUS and V5 models: 100 characters

\* When defaultParamFlag is false (Use Default Parameters):  
  \* Only audioId is required  
  \* Other parameters will use the original audio's parameters

\#\#\# Developer Notes

1\. Generated files are retained for 15 days  
2\. Model version must be consistent with the source music  
3\. This feature is ideal for creating longer compositions by extending existing tracks

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json post /api/v1/generate/extend  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/generate/extend:  
    post:  
      summary: Extend Music  
      operationId: extend-music  
      requestBody:  
        required: true  
        content:  
          application/json:  
            schema:  
              type: object  
              required:  
                \- defaultParamFlag  
                \- audioId  
                \- callBackUrl  
                \- model  
              properties:  
                defaultParamFlag:  
                  type: boolean  
                  description: \>-  
                    Controls parameter usage mode.  

                    \- \`true\`: Use custom parameters (requires \`continueAt\`,  
                    \`prompt\`, \`style\`, and \`title\`).  

                    \- \`false\`: Use original audio parameters (only \`audioId\` is  
                    required).  
                  example: true  
                audioId:  
                  type: string  
                  description: \>-  
                    Audio ID of the track to extend. This is the source track  
                    that will be continued.  
                  example: e231\*\*\*\*-\*\*\*\*-\*\*\*\*-\*\*\*\*-\*\*\*\*8cadc7dc  
                prompt:  
                  type: string  
                  description: \>-  
                    Description of how the music should be extended. Required  
                    when defaultParamFlag is true.  
                  example: Extend the music with more relaxing notes  
                style:  
                  type: string  
                  description: Music style, e.g., Jazz, Classical, Electronic  
                  example: Classical  
                title:  
                  type: string  
                  description: Music title  
                  example: Peaceful Piano Extended  
                continueAt:  
                  type: number  
                  description: \>-  
                    The time point (in seconds) from which to start extending  
                    the music.  

                    \- Required when \`defaultParamFlag\` is \`true\`.  

                    \- Value range: greater than 0 and less than the total  
                    duration of the generated audio.  

                    \- Specifies the position in the original track where the  
                    extension should begin.  
                  example: 60  
                personaId:  
                  type: string  
                  description: \>-  
                    Only available when Custom Mode (\`customMode: true\`) is  
                    enabled. Persona ID to apply to the generated music.  
                    Optional. Use this to apply a specific persona style to your  
                    music generation. 

                    To generate a persona ID, use the \[Generate  
                    Persona\](https://docs.sunoapi.org/suno-api/generate-persona)  
                    endpoint to create a personalized music Persona based on  
                    generated music.  
                  example: persona\_123  
                model:  
                  type: string  
                  description: \>-  
                    Model version to use, must be consistent with the source  
                    audio.  

                    \- Available options:    
                      \- \*\*\`V5\`\*\*: Superior musical expression, faster generation.    
                      \- \*\*\`V4\_5PLUS\`\*\*: V4.5+ is richer sound, new waysto create, max 8 min.    
                      \- \*\*\`V4\_5ALL\`\*\*: V4.5-all is better song structure, max 8 min.    
                      \- \*\*\`V4\_5\`\*\*: V4.5 is smarter prompts, fastergenerations, max 8 min.    
                      \- \*\*\`V4\`\*\*: V4 is improved vocal quality,max 4 min.  
                  enum:  
                    \- V4  
                    \- V4\_5  
                    \- V4\_5PLUS  
                    \- V4\_5ALL  
                    \- V5  
                  example: V4\_5ALL  
                negativeTags:  
                  type: string  
                  description: Music styles to exclude from generation  
                  example: Relaxing Piano  
                vocalGender:  
                  type: string  
                  description: Preferred vocal gender for generated vocals. Optional.  
                  enum:  
                    \- m  
                    \- f  
                  example: m  
                styleWeight:  
                  type: number  
                  description: Weight of the provided style guidance. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                weirdnessConstraint:  
                  type: number  
                  description: Constraint on creative deviation/novelty. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                audioWeight:  
                  type: number  
                  description: \>-  
                    Weight of the input audio influence (where applicable).  
                    Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                callBackUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL to receive task completion notifications when music  
                    extension is complete.

                    For detailed callback format and implementation guide, see  
                    \[Music Extension  
                    Callbacks\](https://docs.sunoapi.org/suno-api/extend-music-callbacks)

                    \- Alternatively, you can use the get music generation  
                    details endpoint to poll task status  
                  example: https://api.example.com/callback  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- $ref: '\#/components/schemas/ApiResponse'  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID for tracking task status  
                            example: 5c79\*\*\*\*be8e  
        '500':  
          $ref: '\#/components/responses/Error'  
      callbacks:  
        audioExtend:  
          '{$request.body\#/callBackUrl}':  
            post:  
              description: \>-  
                System will call this callback when audio generation is  
                complete.

                \#\#\# Callback Example

                \`\`\`json

                {  
                  "code": 200,  
                  "msg": "All generated successfully.",  
                  "data": {  
                    "callbackType": "complete",  
                    "task\_id": "2fac\*\*\*\*9f72",  
                    "data": \[  
                      {  
                        "id": "8551\*\*\*\*662c",  
                        "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "prompt": "\[Verse\] Night city lights shining bright",  
                        "model\_name": "chirp-v3-5",  
                        "title": "Iron Man",  
                        "tags": "electrifying, rock",  
                        "createTime": "2025-01-01 00:00:00",  
                        "duration": 198.44  
                      }  
                    \]  
                  }  
                }

                \`\`\`  
              requestBody:  
                content:  
                  application/json:  
                    schema:  
                      type: object  
                      properties:  
                        code:  
                          type: integer  
                          description: Status code  
                          example: 200  
                        msg:  
                          type: string  
                          description: Response message  
                          example: All generated successfully  
                        data:  
                          type: object  
                          properties:  
                            callbackType:  
                              type: string  
                              description: \>-  
                                Callback type: text (text generation complete),  
                                first (first track complete), complete (all  
                                tracks complete)  
                              enum:  
                                \- text  
                                \- first  
                                \- complete  
                            task\_id:  
                              type: string  
                              description: Task ID  
                            data:  
                              type: array  
                              items:  
                                type: object  
                                properties:  
                                  id:  
                                    type: string  
                                    description: Audio unique identifier (audioId)  
                                  audio\_url:  
                                    type: string  
                                    description: Audio file URL  
                                  source\_audio\_url:  
                                    type: string  
                                    description: Original audio file URL  
                                  stream\_audio\_url:  
                                    type: string  
                                    description: Streaming audio URL  
                                  source\_stream\_audio\_url:  
                                    type: string  
                                    description: Original streaming audio URL  
                                  image\_url:  
                                    type: string  
                                    description: Cover image URL  
                                  source\_image\_url:  
                                    type: string  
                                    description: Original cover image URL  
                                  prompt:  
                                    type: string  
                                    description: Generation prompt/lyrics  
                                  model\_name:  
                                    type: string  
                                    description: Model name used  
                                  title:  
                                    type: string  
                                    description: Music title  
                                  tags:  
                                    type: string  
                                    description: Music tags  
                                  createTime:  
                                    type: string  
                                    description: Creation time  
                                    format: date-time  
                                  duration:  
                                    type: number  
                                    description: Audio duration (seconds)  
              responses:  
                '200':  
                  description: Callback received successfully  
components:  
  schemas:  
    ApiResponse:  
      type: object  
      properties:  
        code:  
          type: integer  
          description: |-  
            \# Status Codes

            \- ✅ 200 \- Request successful  
            \- ⚠️ 400 \- Invalid parameters  
            \- ⚠️ 401 \- Unauthorized access  
            \- ⚠️ 404 \- Invalid request method or path  
            \- ⚠️ 405 \- Rate limit exceeded  
            \- ⚠️ 413 \- Theme or prompt too long  
            \- ⚠️ 429 \- Insufficient credits  
            \- ⚠️ 430 \- Your call frequency is too high. Please try again later.   
            \- ⚠️ 455 \- System maintenance  
            \- ❌ 500 \- Server error  
          example: 200  
          enum:  
            \- 200  
            \- 400  
            \- 401  
            \- 404  
            \- 405  
            \- 413  
            \- 429  
            \- 430  
            \- 455  
            \- 500  
        msg:  
          type: string  
          description: Error message when code \!= 200  
          example: success  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Music Extension Callbacks

\> When music extension tasks are completed, the system will send results to your provided callback URL via POST request

When you submit a task to the Music Extension API, you can use the \`callBackUrl\` parameter to set a callback URL. When the task is completed, the system will automatically push the results to your specified address.

\#\# Callback Mechanism Overview

\<Info\>  
  The callback mechanism eliminates the need to poll the API for task status. The system will proactively push task completion results to your server.  
\</Info\>

\#\#\# Callback Timing

The system will send callback notifications in the following situations:

\* Music extension task completed successfully  
\* Music extension task failed  
\* Errors occurred during task processing

\#\#\# Callback Method

\* \*\*HTTP Method\*\*: POST  
\* \*\*Content Type\*\*: application/json  
\* \*\*Timeout Setting\*\*: 15 seconds

\#\# Callback Request Format

When the task is completed, the system will send a POST request to your \`callBackUrl\` in the following format:

\<CodeGroup\>  
  \`\`\`json Success Callback theme={null}  
  {  
    "code": 200,  
    "msg": "All generated successfully.",  
    "data": {  
      "callbackType": "complete",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": \[  
        {  
          "id": "8551\*\*\*\*662c",  
          "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "prompt": "\[Verse\] Night city lights shining bright",  
          "model\_name": "chirp-v3-5",  
          "title": "Iron Man",  
          "tags": "electrifying, rock",  
          "createTime": "2025-01-01 00:00:00",  
          "duration": 228.28  
        }  
      \]  
    }  
  }  
  \`\`\`

  \`\`\`json Failure Callback theme={null}  
  {  
    "code": 400,  
    "msg": "Music extension failed",  
    "data": {  
      "callbackType": "error",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": null  
    }  
  }  
  \`\`\`  
\</CodeGroup\>

\#\# Status Code Description

\<ParamField path="code" type="integer" required\>  
  Callback status code indicating task processing result:

  | Status Code | Description                                            |  
  | \----------- | \------------------------------------------------------ |  
  | 200         | Success \- Music extension completed                    |  
  | 400         | Bad Request \- Parameter error, content violation, etc. |  
  | 451         | Download Failed \- Unable to download related files     |  
  | 500         | Server Error \- Please try again later                  |  
\</ParamField\>

\<ParamField path="msg" type="string" required\>  
  Status message providing detailed status description  
\</ParamField\>

\<ParamField path="data.callbackType" type="string" required\>  
  Callback type indicating the current callback stage:

  \* \`text\`: Text generation completed  
  \* \`first\`: First music track completed  
  \* \`complete\`: All music tracks completed  
  \* \`error\`: Task failed  
\</ParamField\>

\<ParamField path="data.task\_id" type="string" required\>  
  Task ID, consistent with the taskId returned when you submitted the task  
\</ParamField\>

\<ParamField path="data.data" type="array"\>  
  Music extension result information, returned on success  
\</ParamField\>

\<ParamField path="data.data\[\].id" type="string"\>  
  Music unique identifier  
\</ParamField\>

\<ParamField path="data.data\[\].audio\_url" type="string"\>  
  Extended audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_audio\_url" type="string"\>  
  Original audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].stream\_audio\_url" type="string"\>  
  Streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_stream\_audio\_url" type="string"\>  
  Original streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].image\_url" type="string"\>  
  Cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_image\_url" type="string"\>  
  Original cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].prompt" type="string"\>  
  Generation prompt/lyrics  
\</ParamField\>

\<ParamField path="data.data\[\].model\_name" type="string"\>  
  Model name used  
\</ParamField\>

\<ParamField path="data.data\[\].title" type="string"\>  
  Music title  
\</ParamField\>

\<ParamField path="data.data\[\].tags" type="string"\>  
  Music tags  
\</ParamField\>

\<ParamField path="data.data\[\].createTime" type="string"\>  
  Creation time  
\</ParamField\>

\<ParamField path="data.data\[\].duration" type="number"\>  
  Audio duration (seconds)  
\</ParamField\>

\#\# Callback Reception Examples

Here are example codes for receiving callbacks in popular programming languages:

\<Tabs\>  
  \<Tab title="Node.js"\>  
    \`\`\`javascript  theme={null}  
    const express \= require('express');  
    const app \= express();

    app.use(express.json());

    app.post('/extend-music-callback', (req, res) \=\> {  
      const { code, msg, data } \= req.body;  
        
      console.log('Received music extension callback:', {  
        taskId: data.task\_id,  
        callbackType: data.callbackType,  
        status: code,  
        message: msg  
      });  
        
      if (code \=== 200\) {  
        // Task completed successfully  
        console.log('Music extension completed');  
        const musicData \= data.data || \[\];  
          
        console.log(\`Extended ${musicData.length} music tracks:\`);  
        musicData.forEach((music, index) \=\> {  
          console.log(\`Music ${index \+ 1}:\`);  
          console.log(\`  Title: ${music.title}\`);  
          console.log(\`  Duration: ${music.duration} seconds\`);  
          console.log(\`  Audio URL: ${music.audio\_url}\`);  
          console.log(\`  Cover URL: ${music.image\_url}\`);  
        });  
          
        // Process extended music  
        // Can download audio files, save locally, etc.  
          
      } else {  
        // Task failed  
        console.log('Music extension failed:', msg);  
          
        // Handle failure cases...  
        if (code \=== 400\) {  
          console.log('Parameter error or content violation');  
        } else if (code \=== 451\) {  
          console.log('File download failed');  
        } else if (code \=== 500\) {  
          console.log('Server internal error');  
        }  
      }  
        
      // Return 200 status code to confirm callback received  
      res.status(200).json({ status: 'received' });  
    });

    app.listen(3000, () \=\> {  
      console.log('Callback server running on port 3000');  
    });  
    \`\`\`  
  \</Tab\>

  \<Tab title="Python"\>  
    \`\`\`python  theme={null}  
    from flask import Flask, request, jsonify  
    import requests

    app \= Flask(\_\_name\_\_)

    @app.route('/extend-music-callback', methods=\['POST'\])  
    def handle\_callback():  
        data \= request.json  
          
        code \= data.get('code')  
        msg \= data.get('msg')  
        callback\_data \= data.get('data', {})  
        task\_id \= callback\_data.get('task\_id')  
        callback\_type \= callback\_data.get('callbackType')  
        music\_data \= callback\_data.get('data', \[\])  
          
        print(f"Received music extension callback: {task\_id}, type: {callback\_type}, status: {code}, message: {msg}")  
          
        if code \== 200:  
            \# Task completed successfully  
            print("Music extension completed")  
              
            print(f"Extended {len(music\_data)} music tracks:")  
            for i, music in enumerate(music\_data):  
                print(f"Music {i \+ 1}:")  
                print(f"  Title: {music.get('title')}")  
                print(f"  Duration: {music.get('duration')} seconds")  
                print(f"  Audio URL: {music.get('audio\_url')}")  
                print(f"  Cover URL: {music.get('image\_url')}")  
                  
                \# Download audio file example  
                try:  
                    audio\_url \= music.get('audio\_url')  
                    if audio\_url:  
                        response \= requests.get(audio\_url)  
                        if response.status\_code \== 200:  
                            filename \= f"extended\_music\_{task\_id}\_{i \+ 1}.mp3"  
                            with open(filename, "wb") as f:  
                                f.write(response.content)  
                            print(f"Audio saved as {filename}")  
                except Exception as e:  
                    print(f"Audio download failed: {e}")  
                      
        else:  
            \# Task failed  
            print(f"Music extension failed: {msg}")  
              
            \# Handle failure cases...  
            if code \== 400:  
                print("Parameter error or content violation")  
            elif code \== 451:  
                print("File download failed")  
            elif code \== 500:  
                print("Server internal error")  
          
        \# Return 200 status code to confirm callback received  
        return jsonify({'status': 'received'}), 200

    if \_\_name\_\_ \== '\_\_main\_\_':  
        app.run(host='0.0.0.0', port=3000)  
    \`\`\`  
  \</Tab\>

  \<Tab title="PHP"\>  
    \`\`\`php  theme={null}  
    \<?php  
    header('Content-Type: application/json');

    // Get POST data  
    $input \= file\_get\_contents('php://input');  
    $data \= json\_decode($input, true);

    $code \= $data\['code'\] ?? null;  
    $msg \= $data\['msg'\] ?? '';  
    $callbackData \= $data\['data'\] ?? \[\];  
    $taskId \= $callbackData\['task\_id'\] ?? '';  
    $callbackType \= $callbackData\['callbackType'\] ?? '';  
    $musicData \= $callbackData\['data'\] ?? \[\];

    error\_log("Received music extension callback: $taskId, type: $callbackType, status: $code, message: $msg");

    if ($code \=== 200\) {  
        // Task completed successfully  
        error\_log("Music extension completed");  
          
        error\_log("Extended " . count($musicData) . " music tracks:");  
        foreach ($musicData as $index \=\> $music) {  
            error\_log("Music " . ($index \+ 1\) . ":");  
            error\_log("  Title: " . ($music\['title'\] ?? ''));  
            error\_log("  Duration: " . ($music\['duration'\] ?? 0\) . " seconds");  
            error\_log("  Audio URL: " . ($music\['audio\_url'\] ?? ''));  
            error\_log("  Cover URL: " . ($music\['image\_url'\] ?? ''));  
              
            // Download audio file example  
            try {  
                $audioUrl \= $music\['audio\_url'\] ?? '';  
                if ($audioUrl) {  
                    $audioContent \= file\_get\_contents($audioUrl);  
                    if ($audioContent \!== false) {  
                        $filename \= "extended\_music\_{$taskId}\_" . ($index \+ 1\) . ".mp3";  
                        file\_put\_contents($filename, $audioContent);  
                        error\_log("Audio saved as $filename");  
                    }  
                }  
            } catch (Exception $e) {  
                error\_log("Audio download failed: " . $e-\>getMessage());  
            }  
        }  
          
    } else {  
        // Task failed  
        error\_log("Music extension failed: $msg");  
          
        // Handle failure cases...  
        if ($code \=== 400\) {  
            error\_log("Parameter error or content violation");  
        } elseif ($code \=== 451\) {  
            error\_log("File download failed");  
        } elseif ($code \=== 500\) {  
            error\_log("Server internal error");  
        }  
    }

    // Return 200 status code to confirm callback received  
    http\_response\_code(200);  
    echo json\_encode(\['status' \=\> 'received'\]);  
    ?\>  
    \`\`\`  
  \</Tab\>  
\</Tabs\>

\#\# Best Practices

\<Tip\>  
  \#\#\# Callback URL Configuration Recommendations

  1\. \*\*Use HTTPS\*\*: Ensure your callback URL uses HTTPS protocol for secure data transmission  
  2\. \*\*Verify Source\*\*: Verify the legitimacy of the request source in callback processing  
  3\. \*\*Idempotent Processing\*\*: The same taskId may receive multiple callbacks, ensure processing logic is idempotent  
  4\. \*\*Quick Response\*\*: Callback processing should return a 200 status code as quickly as possible to avoid timeout  
  5\. \*\*Asynchronous Processing\*\*: Complex business logic should be processed asynchronously to avoid blocking callback response  
  6\. \*\*Audio Processing\*\*: Audio download and processing should be done in asynchronous tasks to avoid blocking callback response  
\</Tip\>

\<Warning\>  
  \#\#\# Important Reminders

  \* Callback URL must be a publicly accessible address  
  \* Server must respond within 15 seconds, otherwise it will be considered a timeout  
  \* If 3 consecutive retries fail, the system will stop sending callbacks  
  \* Please ensure the stability of callback processing logic to avoid callback failures due to exceptions  
  \* Generated audio URLs may have time limits, recommend downloading and saving promptly  
  \* Pay attention to content policy compliance to avoid generation failures due to policy violations  
\</Warning\>

\#\# Troubleshooting

If you do not receive callback notifications, please check the following:

\<AccordionGroup\>  
  \<Accordion title="Network Connection Issues"\>  
    \* Confirm that the callback URL is accessible from the public network  
    \* Check firewall settings to ensure inbound requests are not blocked  
    \* Verify that domain name resolution is correct  
  \</Accordion\>

  \<Accordion title="Server Response Issues"\>  
    \* Ensure the server returns HTTP 200 status code within 15 seconds  
    \* Check server logs for error messages  
    \* Verify that the interface path and HTTP method are correct  
  \</Accordion\>

  \<Accordion title="Content Format Issues"\>  
    \* Confirm that the received POST request body is in JSON format  
    \* Check that Content-Type is application/json  
    \* Verify that JSON parsing is correct  
  \</Accordion\>

  \<Accordion title="Audio Processing Issues"\>  
    \* Confirm that audio URLs are accessible  
    \* Check audio download permissions and network connections  
    \* Verify audio save paths and permissions  
    \* Note whether audio content complies with content policies  
  \</Accordion\>  
\</AccordionGroup\>

\#\# Alternative Solution

If you cannot use the callback mechanism, you can also use polling:

\<Card title="Poll Query Results" icon="radar" href="/suno-api/get-music-generation-details"\>  
  Use the get music generation details endpoint to regularly query task status. We recommend querying every 30 seconds.  
\</Card\>

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Music Extension Callbacks

\> When music extension tasks are completed, the system will send results to your provided callback URL via POST request

When you submit a task to the Music Extension API, you can use the \`callBackUrl\` parameter to set a callback URL. When the task is completed, the system will automatically push the results to your specified address.

\#\# Callback Mechanism Overview

\<Info\>  
  The callback mechanism eliminates the need to poll the API for task status. The system will proactively push task completion results to your server.  
\</Info\>

\#\#\# Callback Timing

The system will send callback notifications in the following situations:

\* Music extension task completed successfully  
\* Music extension task failed  
\* Errors occurred during task processing

\#\#\# Callback Method

\* \*\*HTTP Method\*\*: POST  
\* \*\*Content Type\*\*: application/json  
\* \*\*Timeout Setting\*\*: 15 seconds

\#\# Callback Request Format

When the task is completed, the system will send a POST request to your \`callBackUrl\` in the following format:

\<CodeGroup\>  
  \`\`\`json Success Callback theme={null}  
  {  
    "code": 200,  
    "msg": "All generated successfully.",  
    "data": {  
      "callbackType": "complete",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": \[  
        {  
          "id": "8551\*\*\*\*662c",  
          "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "prompt": "\[Verse\] Night city lights shining bright",  
          "model\_name": "chirp-v3-5",  
          "title": "Iron Man",  
          "tags": "electrifying, rock",  
          "createTime": "2025-01-01 00:00:00",  
          "duration": 228.28  
        }  
      \]  
    }  
  }  
  \`\`\`

  \`\`\`json Failure Callback theme={null}  
  {  
    "code": 400,  
    "msg": "Music extension failed",  
    "data": {  
      "callbackType": "error",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": null  
    }  
  }  
  \`\`\`  
\</CodeGroup\>

\#\# Status Code Description

\<ParamField path="code" type="integer" required\>  
  Callback status code indicating task processing result:

  | Status Code | Description                                            |  
  | \----------- | \------------------------------------------------------ |  
  | 200         | Success \- Music extension completed                    |  
  | 400         | Bad Request \- Parameter error, content violation, etc. |  
  | 451         | Download Failed \- Unable to download related files     |  
  | 500         | Server Error \- Please try again later                  |  
\</ParamField\>

\<ParamField path="msg" type="string" required\>  
  Status message providing detailed status description  
\</ParamField\>

\<ParamField path="data.callbackType" type="string" required\>  
  Callback type indicating the current callback stage:

  \* \`text\`: Text generation completed  
  \* \`first\`: First music track completed  
  \* \`complete\`: All music tracks completed  
  \* \`error\`: Task failed  
\</ParamField\>

\<ParamField path="data.task\_id" type="string" required\>  
  Task ID, consistent with the taskId returned when you submitted the task  
\</ParamField\>

\<ParamField path="data.data" type="array"\>  
  Music extension result information, returned on success  
\</ParamField\>

\<ParamField path="data.data\[\].id" type="string"\>  
  Music unique identifier  
\</ParamField\>

\<ParamField path="data.data\[\].audio\_url" type="string"\>  
  Extended audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_audio\_url" type="string"\>  
  Original audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].stream\_audio\_url" type="string"\>  
  Streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_stream\_audio\_url" type="string"\>  
  Original streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].image\_url" type="string"\>  
  Cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_image\_url" type="string"\>  
  Original cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].prompt" type="string"\>  
  Generation prompt/lyrics  
\</ParamField\>

\<ParamField path="data.data\[\].model\_name" type="string"\>  
  Model name used  
\</ParamField\>

\<ParamField path="data.data\[\].title" type="string"\>  
  Music title  
\</ParamField\>

\<ParamField path="data.data\[\].tags" type="string"\>  
  Music tags  
\</ParamField\>

\<ParamField path="data.data\[\].createTime" type="string"\>  
  Creation time  
\</ParamField\>

\<ParamField path="data.data\[\].duration" type="number"\>  
  Audio duration (seconds)  
\</ParamField\>

\#\# Callback Reception Examples

Here are example codes for receiving callbacks in popular programming languages:

\<Tabs\>  
  \<Tab title="Node.js"\>  
    \`\`\`javascript  theme={null}  
    const express \= require('express');  
    const app \= express();

    app.use(express.json());

    app.post('/extend-music-callback', (req, res) \=\> {  
      const { code, msg, data } \= req.body;  
        
      console.log('Received music extension callback:', {  
        taskId: data.task\_id,  
        callbackType: data.callbackType,  
        status: code,  
        message: msg  
      });  
        
      if (code \=== 200\) {  
        // Task completed successfully  
        console.log('Music extension completed');  
        const musicData \= data.data || \[\];  
          
        console.log(\`Extended ${musicData.length} music tracks:\`);  
        musicData.forEach((music, index) \=\> {  
          console.log(\`Music ${index \+ 1}:\`);  
          console.log(\`  Title: ${music.title}\`);  
          console.log(\`  Duration: ${music.duration} seconds\`);  
          console.log(\`  Audio URL: ${music.audio\_url}\`);  
          console.log(\`  Cover URL: ${music.image\_url}\`);  
        });  
          
        // Process extended music  
        // Can download audio files, save locally, etc.  
          
      } else {  
        // Task failed  
        console.log('Music extension failed:', msg);  
          
        // Handle failure cases...  
        if (code \=== 400\) {  
          console.log('Parameter error or content violation');  
        } else if (code \=== 451\) {  
          console.log('File download failed');  
        } else if (code \=== 500\) {  
          console.log('Server internal error');  
        }  
      }  
        
      // Return 200 status code to confirm callback received  
      res.status(200).json({ status: 'received' });  
    });

    app.listen(3000, () \=\> {  
      console.log('Callback server running on port 3000');  
    });  
    \`\`\`  
  \</Tab\>

  \<Tab title="Python"\>  
    \`\`\`python  theme={null}  
    from flask import Flask, request, jsonify  
    import requests

    app \= Flask(\_\_name\_\_)

    @app.route('/extend-music-callback', methods=\['POST'\])  
    def handle\_callback():  
        data \= request.json  
          
        code \= data.get('code')  
        msg \= data.get('msg')  
        callback\_data \= data.get('data', {})  
        task\_id \= callback\_data.get('task\_id')  
        callback\_type \= callback\_data.get('callbackType')  
        music\_data \= callback\_data.get('data', \[\])  
          
        print(f"Received music extension callback: {task\_id}, type: {callback\_type}, status: {code}, message: {msg}")  
          
        if code \== 200:  
            \# Task completed successfully  
            print("Music extension completed")  
              
            print(f"Extended {len(music\_data)} music tracks:")  
            for i, music in enumerate(music\_data):  
                print(f"Music {i \+ 1}:")  
                print(f"  Title: {music.get('title')}")  
                print(f"  Duration: {music.get('duration')} seconds")  
                print(f"  Audio URL: {music.get('audio\_url')}")  
                print(f"  Cover URL: {music.get('image\_url')}")  
                  
                \# Download audio file example  
                try:  
                    audio\_url \= music.get('audio\_url')  
                    if audio\_url:  
                        response \= requests.get(audio\_url)  
                        if response.status\_code \== 200:  
                            filename \= f"extended\_music\_{task\_id}\_{i \+ 1}.mp3"  
                            with open(filename, "wb") as f:  
                                f.write(response.content)  
                            print(f"Audio saved as {filename}")  
                except Exception as e:  
                    print(f"Audio download failed: {e}")  
                      
        else:  
            \# Task failed  
            print(f"Music extension failed: {msg}")  
              
            \# Handle failure cases...  
            if code \== 400:  
                print("Parameter error or content violation")  
            elif code \== 451:  
                print("File download failed")  
            elif code \== 500:  
                print("Server internal error")  
          
        \# Return 200 status code to confirm callback received  
        return jsonify({'status': 'received'}), 200

    if \_\_name\_\_ \== '\_\_main\_\_':  
        app.run(host='0.0.0.0', port=3000)  
    \`\`\`  
  \</Tab\>

  \<Tab title="PHP"\>  
    \`\`\`php  theme={null}  
    \<?php  
    header('Content-Type: application/json');

    // Get POST data  
    $input \= file\_get\_contents('php://input');  
    $data \= json\_decode($input, true);

    $code \= $data\['code'\] ?? null;  
    $msg \= $data\['msg'\] ?? '';  
    $callbackData \= $data\['data'\] ?? \[\];  
    $taskId \= $callbackData\['task\_id'\] ?? '';  
    $callbackType \= $callbackData\['callbackType'\] ?? '';  
    $musicData \= $callbackData\['data'\] ?? \[\];

    error\_log("Received music extension callback: $taskId, type: $callbackType, status: $code, message: $msg");

    if ($code \=== 200\) {  
        // Task completed successfully  
        error\_log("Music extension completed");  
          
        error\_log("Extended " . count($musicData) . " music tracks:");  
        foreach ($musicData as $index \=\> $music) {  
            error\_log("Music " . ($index \+ 1\) . ":");  
            error\_log("  Title: " . ($music\['title'\] ?? ''));  
            error\_log("  Duration: " . ($music\['duration'\] ?? 0\) . " seconds");  
            error\_log("  Audio URL: " . ($music\['audio\_url'\] ?? ''));  
            error\_log("  Cover URL: " . ($music\['image\_url'\] ?? ''));  
              
            // Download audio file example  
            try {  
                $audioUrl \= $music\['audio\_url'\] ?? '';  
                if ($audioUrl) {  
                    $audioContent \= file\_get\_contents($audioUrl);  
                    if ($audioContent \!== false) {  
                        $filename \= "extended\_music\_{$taskId}\_" . ($index \+ 1\) . ".mp3";  
                        file\_put\_contents($filename, $audioContent);  
                        error\_log("Audio saved as $filename");  
                    }  
                }  
            } catch (Exception $e) {  
                error\_log("Audio download failed: " . $e-\>getMessage());  
            }  
        }  
          
    } else {  
        // Task failed  
        error\_log("Music extension failed: $msg");  
          
        // Handle failure cases...  
        if ($code \=== 400\) {  
            error\_log("Parameter error or content violation");  
        } elseif ($code \=== 451\) {  
            error\_log("File download failed");  
        } elseif ($code \=== 500\) {  
            error\_log("Server internal error");  
        }  
    }

    // Return 200 status code to confirm callback received  
    http\_response\_code(200);  
    echo json\_encode(\['status' \=\> 'received'\]);  
    ?\>  
    \`\`\`  
  \</Tab\>  
\</Tabs\>

\#\# Best Practices

\<Tip\>  
  \#\#\# Callback URL Configuration Recommendations

  1\. \*\*Use HTTPS\*\*: Ensure your callback URL uses HTTPS protocol for secure data transmission  
  2\. \*\*Verify Source\*\*: Verify the legitimacy of the request source in callback processing  
  3\. \*\*Idempotent Processing\*\*: The same taskId may receive multiple callbacks, ensure processing logic is idempotent  
  4\. \*\*Quick Response\*\*: Callback processing should return a 200 status code as quickly as possible to avoid timeout  
  5\. \*\*Asynchronous Processing\*\*: Complex business logic should be processed asynchronously to avoid blocking callback response  
  6\. \*\*Audio Processing\*\*: Audio download and processing should be done in asynchronous tasks to avoid blocking callback response  
\</Tip\>

\<Warning\>  
  \#\#\# Important Reminders

  \* Callback URL must be a publicly accessible address  
  \* Server must respond within 15 seconds, otherwise it will be considered a timeout  
  \* If 3 consecutive retries fail, the system will stop sending callbacks  
  \* Please ensure the stability of callback processing logic to avoid callback failures due to exceptions  
  \* Generated audio URLs may have time limits, recommend downloading and saving promptly  
  \* Pay attention to content policy compliance to avoid generation failures due to policy violations  
\</Warning\>

\#\# Troubleshooting

If you do not receive callback notifications, please check the following:

\<AccordionGroup\>  
  \<Accordion title="Network Connection Issues"\>  
    \* Confirm that the callback URL is accessible from the public network  
    \* Check firewall settings to ensure inbound requests are not blocked  
    \* Verify that domain name resolution is correct  
  \</Accordion\>

  \<Accordion title="Server Response Issues"\>  
    \* Ensure the server returns HTTP 200 status code within 15 seconds  
    \* Check server logs for error messages  
    \* Verify that the interface path and HTTP method are correct  
  \</Accordion\>

  \<Accordion title="Content Format Issues"\>  
    \* Confirm that the received POST request body is in JSON format  
    \* Check that Content-Type is application/json  
    \* Verify that JSON parsing is correct  
  \</Accordion\>

  \<Accordion title="Audio Processing Issues"\>  
    \* Confirm that audio URLs are accessible  
    \* Check audio download permissions and network connections  
    \* Verify audio save paths and permissions  
    \* Note whether audio content complies with content policies  
  \</Accordion\>  
\</AccordionGroup\>

\#\# Alternative Solution

If you cannot use the callback mechanism, you can also use polling:

\<Card title="Poll Query Results" icon="radar" href="/suno-api/get-music-generation-details"\>  
  Use the get music generation details endpoint to regularly query task status. We recommend querying every 30 seconds.  
\</Card\>

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Upload and Cover Audio Callbacks

\> When upload and cover audio tasks are completed, the system will send results to your provided callback URL via POST request

When you submit a task to the Upload and Cover Audio API, you can use the \`callBackUrl\` parameter to set a callback URL. When the task is completed, the system will automatically push the results to your specified address.

\#\# Callback Mechanism Overview

\<Info\>  
  The callback mechanism eliminates the need to poll the API for task status. The system will proactively push task completion results to your server.  
\</Info\>

\#\#\# Callback Timing

The system will send callback notifications in the following situations:

\* Audio covering task completed successfully  
\* Audio covering task failed  
\* Errors occurred during task processing

\#\#\# Callback Method

\* \*\*HTTP Method\*\*: POST  
\* \*\*Content Type\*\*: application/json  
\* \*\*Timeout Setting\*\*: 15 seconds

\#\# Callback Request Format

When the task is completed, the system will send a POST request to your \`callBackUrl\` in the following format:

\<CodeGroup\>  
  \`\`\`json Success Callback theme={null}  
  {  
    "code": 200,  
    "msg": "All generated successfully.",  
    "data": {  
      "callbackType": "complete",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": \[  
        {  
          "id": "8551\*\*\*\*662c",  
          "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "prompt": "\[Verse\] Night city lights shining bright",  
          "model\_name": "chirp-v3-5",  
          "title": "Iron Man",  
          "tags": "electrifying, rock",  
          "createTime": "2025-01-01 00:00:00",  
          "duration": 228.28  
        }  
      \]  
    }  
  }  
  \`\`\`

  \`\`\`json Failure Callback theme={null}  
  {  
    "code": 400,  
    "msg": "Audio covering failed",  
    "data": {  
      "callbackType": "error",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": null  
    }  
  }  
  \`\`\`  
\</CodeGroup\>

\#\# Status Code Description

\<ParamField path="code" type="integer" required\>  
  Callback status code indicating task processing result:

  | Status Code | Description                                                                           |  
  | \----------- | \------------------------------------------------------------------------------------- |  
  | 200         | Success \- Audio covering completed                                                    |  
  | 400         | Bad Request \- Parameter error, unsupported audio file format, content violation, etc. |  
  | 451         | Download Failed \- Unable to download source audio file                                |  
  | 500         | Server Error \- Please try again later                                                 |  
\</ParamField\>

\<ParamField path="msg" type="string" required\>  
  Status message providing detailed status description  
\</ParamField\>

\<ParamField path="data.callbackType" type="string" required\>  
  Callback type indicating the current callback stage:

  \* \`text\`: Text generation completed  
  \* \`first\`: First music track completed  
  \* \`complete\`: All music tracks completed  
  \* \`error\`: Task failed  
\</ParamField\>

\<ParamField path="data.task\_id" type="string" required\>  
  Task ID, consistent with the taskId returned when you submitted the task  
\</ParamField\>

\<ParamField path="data.data" type="array"\>  
  Audio covering result information, returned on success  
\</ParamField\>

\<ParamField path="data.data\[\].id" type="string"\>  
  Music unique identifier  
\</ParamField\>

\<ParamField path="data.data\[\].audio\_url" type="string"\>  
  Covered audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_audio\_url" type="string"\>  
  Original audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].stream\_audio\_url" type="string"\>  
  Streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_stream\_audio\_url" type="string"\>  
  Original streaming audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].image\_url" type="string"\>  
  Cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_image\_url" type="string"\>  
  Original cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].prompt" type="string"\>  
  Generation prompt/lyrics  
\</ParamField\>

\<ParamField path="data.data\[\].model\_name" type="string"\>  
  Model name used  
\</ParamField\>

\<ParamField path="data.data\[\].title" type="string"\>  
  Music title  
\</ParamField\>

\<ParamField path="data.data\[\].tags" type="string"\>  
  Music tags  
\</ParamField\>

\<ParamField path="data.data\[\].createTime" type="string"\>  
  Creation time  
\</ParamField\>

\<ParamField path="data.data\[\].duration" type="number"\>  
  Audio duration (seconds)  
\</ParamField\>

\#\# Callback Reception Examples

Here are example codes for receiving callbacks in popular programming languages:

\<Tabs\>  
  \<Tab title="Node.js"\>  
    \`\`\`javascript  theme={null}  
    const express \= require('express');  
    const app \= express();

    app.use(express.json());

    app.post('/upload-cover-callback', (req, res) \=\> {  
      const { code, msg, data } \= req.body;  
        
      console.log('Received audio covering callback:', {  
        taskId: data.task\_id,  
        callbackType: data.callbackType,  
        status: code,  
        message: msg  
      });  
        
      if (code \=== 200\) {  
        // Task completed successfully  
        console.log('Audio covering completed');  
        const musicData \= data.data || \[\];  
          
        console.log(\`Covered ${musicData.length} music tracks:\`);  
        musicData.forEach((music, index) \=\> {  
          console.log(\`Covered music ${index \+ 1}:\`);  
          console.log(\`  Title: ${music.title}\`);  
          console.log(\`  Duration: ${music.duration} seconds\`);  
          console.log(\`  Style tags: ${music.tags}\`);  
          console.log(\`  Covered audio URL: ${music.audio\_url}\`);  
          console.log(\`  Cover URL: ${music.image\_url}\`);  
        });  
          
        // Process covered music  
        // Can download audio files, save locally, etc.  
          
      } else {  
        // Task failed  
        console.log('Audio covering failed:', msg);  
          
        // Handle failure cases...  
        if (code \=== 400\) {  
          console.log('Parameter error or content violation');  
        } else if (code \=== 451\) {  
          console.log('Source audio file download failed');  
        } else if (code \=== 500\) {  
          console.log('Server internal error');  
        }  
      }  
        
      // Return 200 status code to confirm callback received  
      res.status(200).json({ status: 'received' });  
    });

    app.listen(3000, () \=\> {  
      console.log('Callback server running on port 3000');  
    });  
    \`\`\`  
  \</Tab\>

  \<Tab title="Python"\>  
    \`\`\`python  theme={null}  
    from flask import Flask, request, jsonify  
    import requests

    app \= Flask(\_\_name\_\_)

    @app.route('/upload-cover-callback', methods=\['POST'\])  
    def handle\_callback():  
        data \= request.json  
          
        code \= data.get('code')  
        msg \= data.get('msg')  
        callback\_data \= data.get('data', {})  
        task\_id \= callback\_data.get('task\_id')  
        callback\_type \= callback\_data.get('callbackType')  
        music\_data \= callback\_data.get('data', \[\])  
          
        print(f"Received audio covering callback: {task\_id}, type: {callback\_type}, status: {code}, message: {msg}")  
          
        if code \== 200:  
            \# Task completed successfully  
            print("Audio covering completed")  
              
            print(f"Covered {len(music\_data)} music tracks:")  
            for i, music in enumerate(music\_data):  
                print(f"Covered music {i \+ 1}:")  
                print(f"  Title: {music.get('title')}")  
                print(f"  Duration: {music.get('duration')} seconds")  
                print(f"  Style tags: {music.get('tags')}")  
                print(f"  Covered audio URL: {music.get('audio\_url')}")  
                print(f"  Cover URL: {music.get('image\_url')}")  
                  
                \# Download covered audio file example  
                try:  
                    audio\_url \= music.get('audio\_url')  
                    if audio\_url:  
                        response \= requests.get(audio\_url)  
                        if response.status\_code \== 200:  
                            filename \= f"covered\_music\_{task\_id}\_{i \+ 1}.mp3"  
                            with open(filename, "wb") as f:  
                                f.write(response.content)  
                            print(f"Covered audio saved as {filename}")  
                except Exception as e:  
                    print(f"Audio download failed: {e}")  
                      
        else:  
            \# Task failed  
            print(f"Audio covering failed: {msg}")  
              
            \# Handle failure cases...  
            if code \== 400:  
                print("Parameter error or content violation")  
            elif code \== 451:  
                print("Source audio file download failed")  
            elif code \== 500:  
                print("Server internal error")  
          
        \# Return 200 status code to confirm callback received  
        return jsonify({'status': 'received'}), 200

    if \_\_name\_\_ \== '\_\_main\_\_':  
        app.run(host='0.0.0.0', port=3000)  
    \`\`\`  
  \</Tab\>

  \<Tab title="PHP"\>  
    \`\`\`php  theme={null}  
    \<?php  
    header('Content-Type: application/json');

    // Get POST data  
    $input \= file\_get\_contents('php://input');  
    $data \= json\_decode($input, true);

    $code \= $data\['code'\] ?? null;  
    $msg \= $data\['msg'\] ?? '';  
    $callbackData \= $data\['data'\] ?? \[\];  
    $taskId \= $callbackData\['task\_id'\] ?? '';  
    $callbackType \= $callbackData\['callbackType'\] ?? '';  
    $musicData \= $callbackData\['data'\] ?? \[\];

    error\_log("Received audio covering callback: $taskId, type: $callbackType, status: $code, message: $msg");

    if ($code \=== 200\) {  
        // Task completed successfully  
        error\_log("Audio covering completed");  
          
        error\_log("Covered " . count($musicData) . " music tracks:");  
        foreach ($musicData as $index \=\> $music) {  
            error\_log("Covered music " . ($index \+ 1\) . ":");  
            error\_log("  Title: " . ($music\['title'\] ?? ''));  
            error\_log("  Duration: " . ($music\['duration'\] ?? 0\) . " seconds");  
            error\_log("  Style tags: " . ($music\['tags'\] ?? ''));  
            error\_log("  Covered audio URL: " . ($music\['audio\_url'\] ?? ''));  
            error\_log("  Cover URL: " . ($music\['image\_url'\] ?? ''));  
              
            // Download covered audio file example  
            try {  
                $audioUrl \= $music\['audio\_url'\] ?? '';  
                if ($audioUrl) {  
                    $audioContent \= file\_get\_contents($audioUrl);  
                    if ($audioContent \!== false) {  
                        $filename \= "covered\_music\_{$taskId}\_" . ($index \+ 1\) . ".mp3";  
                        file\_put\_contents($filename, $audioContent);  
                        error\_log("Covered audio saved as $filename");  
                    }  
                }  
            } catch (Exception $e) {  
                error\_log("Audio download failed: " . $e-\>getMessage());  
            }  
        }  
          
    } else {  
        // Task failed  
        error\_log("Audio covering failed: $msg");  
          
        // Handle failure cases...  
        if ($code \=== 400\) {  
            error\_log("Parameter error or content violation");  
        } elseif ($code \=== 451\) {  
            error\_log("Source audio file download failed");  
        } elseif ($code \=== 500\) {  
            error\_log("Server internal error");  
        }  
    }

    // Return 200 status code to confirm callback received  
    http\_response\_code(200);  
    echo json\_encode(\['status' \=\> 'received'\]);  
    ?\>  
    \`\`\`  
  \</Tab\>  
\</Tabs\>

\#\# Best Practices

\<Tip\>  
  \#\#\# Callback URL Configuration Recommendations

  1\. \*\*Use HTTPS\*\*: Ensure your callback URL uses HTTPS protocol for secure data transmission  
  2\. \*\*Verify Source\*\*: Verify the legitimacy of the request source in callback processing  
  3\. \*\*Idempotent Processing\*\*: The same taskId may receive multiple callbacks, ensure processing logic is idempotent  
  4\. \*\*Quick Response\*\*: Callback processing should return a 200 status code as quickly as possible to avoid timeout  
  5\. \*\*Asynchronous Processing\*\*: Complex business logic should be processed asynchronously to avoid blocking callback response  
  6\. \*\*Audio Processing\*\*: Audio download and processing should be done in asynchronous tasks to avoid blocking callback response  
\</Tip\>

\<Warning\>  
  \#\#\# Important Reminders

  \* Callback URL must be a publicly accessible address  
  \* Server must respond within 15 seconds, otherwise it will be considered a timeout  
  \* If 3 consecutive retries fail, the system will stop sending callbacks  
  \* Please ensure the stability of callback processing logic to avoid callback failures due to exceptions  
  \* Generated audio URLs may have time limits, recommend downloading and saving promptly  
  \* Pay attention to content policy compliance to avoid generation failures due to policy violations  
  \* Ensure uploaded audio file format is supported  
\</Warning\>

\#\# Troubleshooting

If you do not receive callback notifications, please check the following:

\<AccordionGroup\>  
  \<Accordion title="Network Connection Issues"\>  
    \* Confirm that the callback URL is accessible from the public network  
    \* Check firewall settings to ensure inbound requests are not blocked  
    \* Verify that domain name resolution is correct  
  \</Accordion\>

  \<Accordion title="Server Response Issues"\>  
    \* Ensure the server returns HTTP 200 status code within 15 seconds  
    \* Check server logs for error messages  
    \* Verify that the interface path and HTTP method are correct  
  \</Accordion\>

  \<Accordion title="Content Format Issues"\>  
    \* Confirm that the received POST request body is in JSON format  
    \* Check that Content-Type is application/json  
    \* Verify that JSON parsing is correct  
  \</Accordion\>

  \<Accordion title="Audio Processing Issues"\>  
    \* Confirm that audio URLs are accessible  
    \* Check audio download permissions and network connections  
    \* Verify audio save paths and permissions  
    \* Note whether audio content complies with content policies  
    \* Confirm source audio file format is supported  
  \</Accordion\>  
\</AccordionGroup\>

\#\# Alternative Solution

If you cannot use the callback mechanism, you can also use polling:

\<Card title="Poll Query Results" icon="radar" href="/suno-api/get-music-generation-details"\>  
  Use the get music generation details endpoint to regularly query task status. We recommend querying every 30 seconds.  
\</Card\>

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Upload And Extend Audio

\> This API extends audio tracks while preserving the original style of the audio track. It includes Suno's upload functionality, allowing users to upload audio files for processing. The expected result is a longer track that seamlessly continues the input style.

\#\#\# Parameter Usage Guide

\* When defaultParamFlag is true (Custom Parameters):  
  \* If instrumental is true: style, title, and uploadUrl are required  
  \* If instrumental is false: style, prompt, title, and uploadUrl are required  
  \* prompt length limit by model:  
    \* \*\*V4\*\*: Maximum 3000 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL & V5\*\*: Maximum 5000 characters  
  \* style length limit by model:  
    \* \*\*V4\*\*: Maximum 200 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL & V5\*\*: Maximum 1000 characters  
  \* title length limit by model:  
    \* \*\*V4 & V4\\\_5ALL\*\*: Maximum 80 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS & V5\*\*: Maximum 100 characters  
  \* continueAt: the time point in seconds from which to start extending (must be greater than 0 and less than the uploaded audio duration)  
  \* uploadUrl: specifies the upload location for audio files; ensure uploaded audio does not exceed 8 minutes.  
    \* \*\*Important\*\*: When using the \*\*V4\\\_5ALL\*\* model, the uploaded audio file must not exceed \*\*1 minute\*\* in length.  
\* When defaultParamFlag is false (Default Parameters):  
  \* Regardless of instrumental setting, only uploadUrl and prompt are required  
  \* Other parameters will use the original audio's parameters

\#\#\# Developer Notes

1\. Generated files will be retained for 14 days  
2\. Model version must be consistent with the source music  
3\. \*\*V4\\\_5ALL Model Upload Limit\*\*: When using the V4\\\_5ALL model, the uploaded audio file must not exceed \*\*1 minute\*\* in length.  
4\. This feature is ideal for creating longer works by extending existing music  
5\. uploadUrl parameter specifies the upload location for audio files; provide a valid URL.

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json post /api/v1/generate/upload-extend  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/generate/upload-extend:  
    post:  
      summary: Upload And Extend Audio  
      operationId: upload-and-extend-audio  
      requestBody:  
        required: true  
        content:  
          application/json:  
            schema:  
              type: object  
              required:  
                \- uploadUrl  
                \- defaultParamFlag  
                \- callBackUrl  
                \- model  
              properties:  
                uploadUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL for uploading audio files, required regardless of  
                    whether defaultParamFlag is true or false. Ensure the  
                    uploaded audio does not exceed 8 minutes in length.  
                    \*\*Note\*\*: When using the V4\_5ALL model, the uploaded audio  
                    file must not exceed \*\*1 minute\*\* in length.  
                  example: https://storage.example.com/upload  
                defaultParamFlag:  
                  type: boolean  
                  description: \>-  
                    Enable custom mode for advanced audio generation settings.  

                    \- Set to \`true\` to use custom parameter mode (requires  
                    \`style\`, \`title\`, and \`uploadUrl\`; if \`instrumental\` is  
                    \`false\`, \`uploadUrl\` and \`prompt\` are required). If  
                    \`instrumental\` is \`false\`, the prompt will be strictly used  
                    as lyrics.  

                    \- Set to \`false\` to use non-custom mode (only \`uploadUrl\`  
                    required). Lyrics will be automatically generated based on  
                    the prompt.  
                  example: true  
                instrumental:  
                  type: boolean  
                  description: \>-  
                    Determines whether the audio is instrumental (without  
                    lyrics).  

                    \- In custom parameter mode (\`defaultParamFlag: true\`):    
                      \- If \`true\`: only \`style\`, \`title\`, and \`uploadUrl\` are required.    
                      \- If \`false\`: \`style\`, \`title\`, \`prompt\` (\`prompt\` will be used as exact lyrics), and \`uploadUrl\` are required.    
                    \- In non-custom parameter mode (\`defaultParamFlag: false\`):  
                    does not affect required fields (only \`uploadUrl\` needed).  
                    If \`false\`, lyrics will be automatically generated.  
                  example: true  
                prompt:  
                  type: string  
                  description: \>-  
                    Description of how the music should be extended. Required  
                    when defaultParamFlag is true. Character limits by model:    
                      \- \*\*V4\*\*: Maximum 3000 characters    
                      \- \*\*V4\_5, V4\_5PLUS, V4\_5ALL & V5\*\*: Maximum 5000 characters  
                  example: Extend the music with more relaxing notes  
                style:  
                  type: string  
                  description: \>-  
                    Music style, e.g., Jazz, Classical, Electronic. Character  
                    limits by model:    
                      \- \*\*V4\*\*: Maximum 200 characters    
                      \- \*\*V4\_5, V4\_5PLUS, V4\_5ALL & V5\*\*: Maximum 1000 characters  
                  example: Classical  
                title:  
                  type: string  
                  description: |-  
                    Music title. Character limits by model:    
                      \- \*\*V4 & V4\_5ALL\*\*: Maximum 80 characters    
                      \- \*\*V4\_5, V4\_5PLUS & V5\*\*: Maximum 100 characters  
                  example: Peaceful Piano Extended  
                continueAt:  
                  type: number  
                  description: \>-  
                    The time point (in seconds) from which to start extending  
                    the music.  

                    \- Required when \`defaultParamFlag\` is \`true\`.  

                    \- Value range: greater than 0 and less than the total  
                    duration of the uploaded audio.  

                    \- Specifies the position in the original track where the  
                    extension should begin.  
                  example: 60  
                personaId:  
                  type: string  
                  description: \>-  
                    Only available when Custom Mode (\`customMode: true\`) is  
                    enabled. Persona ID to apply to the generated music.  
                    Optional. Use this to apply a specific persona style to your  
                    music generation. 

                    To generate a persona ID, use the \[Generate  
                    Persona\](https://docs.sunoapi.org/suno-api/generate-persona)  
                    endpoint to create a personalized music Persona based on  
                    generated music.  
                  example: persona\_123  
                model:  
                  type: string  
                  description: \>-  
                    Model version to use, must be consistent with the source  
                    audio  
                  enum:  
                    \- V4  
                    \- V4\_5  
                    \- V4\_5PLUS  
                    \- V4\_5ALL  
                    \- V5  
                  example: V4\_5ALL  
                negativeTags:  
                  type: string  
                  description: Music styles to exclude from generation  
                  example: Relaxing Piano  
                vocalGender:  
                  type: string  
                  description: Preferred vocal gender for generated vocals. Optional.  
                  enum:  
                    \- m  
                    \- f  
                  example: m  
                styleWeight:  
                  type: number  
                  description: Weight of the provided style guidance. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                weirdnessConstraint:  
                  type: number  
                  description: Constraint on creative deviation/novelty. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                audioWeight:  
                  type: number  
                  description: \>-  
                    Weight of the input audio influence (where applicable).  
                    Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                callBackUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL to receive task completion notifications when music  
                    extension is complete.

                    For detailed callback format and implementation guide, see  
                    \[Upload and Extend Audio  
                    Callbacks\](https://docs.sunoapi.org/suno-api/upload-and-extend-audio-callbacks)

                    \- Alternatively, you can use the get music generation  
                    details endpoint to poll task status  
                  example: https://api.example.com/callback  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- $ref: '\#/components/schemas/ApiResponse'  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID for tracking task status  
                            example: 5c79\*\*\*\*be8e  
        '500':  
          $ref: '\#/components/responses/Error'  
      callbacks:  
        audioExtend:  
          '{$request.body\#/callBackUrl}':  
            post:  
              description: \>-  
                System will call this callback when audio generation is  
                complete.

                \#\#\# Callback Example

                \`\`\`json

                {  
                  "code": 200,  
                  "msg": "All generated successfully.",  
                  "data": {  
                    "callbackType": "complete",  
                    "task\_id": "2fac\*\*\*\*9f72",  
                    "data": \[  
                      {  
                        "id": "8551\*\*\*\*662c",  
                        "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "prompt": "\[Verse\] Night city lights shining bright",  
                        "model\_name": "chirp-v3-5",  
                        "title": "Iron Man",  
                        "tags": "electrifying, rock",  
                        "createTime": "2025-01-01 00:00:00",  
                        "duration": 198.44  
                      }  
                    \]  
                  }  
                }

                \`\`\`  
              requestBody:  
                content:  
                  application/json:  
                    schema:  
                      type: object  
                      properties:  
                        code:  
                          type: integer  
                          description: Status code  
                          example: 200  
                        msg:  
                          type: string  
                          description: Response message  
                          example: All generated successfully  
                        data:  
                          type: object  
                          properties:  
                            callbackType:  
                              type: string  
                              description: \>-  
                                Callback type: text (text generation complete),  
                                first (first track complete), complete (all  
                                tracks complete)  
                              enum:  
                                \- text  
                                \- first  
                                \- complete  
                            task\_id:  
                              type: string  
                              description: Task ID  
                            data:  
                              type: array  
                              items:  
                                type: object  
                                properties:  
                                  id:  
                                    type: string  
                                    description: Audio unique identifier (audioId)  
                                  audio\_url:  
                                    type: string  
                                    description: Audio file URL  
                                  source\_audio\_url:  
                                    type: string  
                                    description: Original audio file URL  
                                  stream\_audio\_url:  
                                    type: string  
                                    description: Streaming audio URL  
                                  source\_stream\_audio\_url:  
                                    type: string  
                                    description: Original streaming audio URL  
                                  image\_url:  
                                    type: string  
                                    description: Cover image URL  
                                  source\_image\_url:  
                                    type: string  
                                    description: Original cover image URL  
                                  prompt:  
                                    type: string  
                                    description: Generation prompt/lyrics  
                                  model\_name:  
                                    type: string  
                                    description: Model name used  
                                  title:  
                                    type: string  
                                    description: Music title  
                                  tags:  
                                    type: string  
                                    description: Music tags  
                                  createTime:  
                                    type: string  
                                    description: Creation time  
                                    format: date-time  
                                  duration:  
                                    type: number  
                                    description: Audio duration (seconds)  
              responses:  
                '200':  
                  description: Callback received successfully  
components:  
  schemas:  
    ApiResponse:  
      type: object  
      properties:  
        code:  
          type: integer  
          description: |-  
            \# Status Codes

            \- ✅ 200 \- Request successful  
            \- ⚠️ 400 \- Invalid parameters  
            \- ⚠️ 401 \- Unauthorized access  
            \- ⚠️ 404 \- Invalid request method or path  
            \- ⚠️ 405 \- Rate limit exceeded  
            \- ⚠️ 413 \- Theme or prompt too long  
            \- ⚠️ 429 \- Insufficient credits  
            \- ⚠️ 430 \- Your call frequency is too high. Please try again later.   
            \- ⚠️ 455 \- System maintenance  
            \- ❌ 500 \- Server error  
          example: 200  
          enum:  
            \- 200  
            \- 400  
            \- 401  
            \- 404  
            \- 405  
            \- 413  
            \- 429  
            \- 430  
            \- 455  
            \- 500  
        msg:  
          type: string  
          description: Error message when code \!= 200  
          example: success  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Upload And Extend Audio

\> This API extends audio tracks while preserving the original style of the audio track. It includes Suno's upload functionality, allowing users to upload audio files for processing. The expected result is a longer track that seamlessly continues the input style.

\#\#\# Parameter Usage Guide

\* When defaultParamFlag is true (Custom Parameters):  
  \* If instrumental is true: style, title, and uploadUrl are required  
  \* If instrumental is false: style, prompt, title, and uploadUrl are required  
  \* prompt length limit by model:  
    \* \*\*V4\*\*: Maximum 3000 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL & V5\*\*: Maximum 5000 characters  
  \* style length limit by model:  
    \* \*\*V4\*\*: Maximum 200 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL & V5\*\*: Maximum 1000 characters  
  \* title length limit by model:  
    \* \*\*V4 & V4\\\_5ALL\*\*: Maximum 80 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS & V5\*\*: Maximum 100 characters  
  \* continueAt: the time point in seconds from which to start extending (must be greater than 0 and less than the uploaded audio duration)  
  \* uploadUrl: specifies the upload location for audio files; ensure uploaded audio does not exceed 8 minutes.  
    \* \*\*Important\*\*: When using the \*\*V4\\\_5ALL\*\* model, the uploaded audio file must not exceed \*\*1 minute\*\* in length.  
\* When defaultParamFlag is false (Default Parameters):  
  \* Regardless of instrumental setting, only uploadUrl and prompt are required  
  \* Other parameters will use the original audio's parameters

\#\#\# Developer Notes

1\. Generated files will be retained for 14 days  
2\. Model version must be consistent with the source music  
3\. \*\*V4\\\_5ALL Model Upload Limit\*\*: When using the V4\\\_5ALL model, the uploaded audio file must not exceed \*\*1 minute\*\* in length.  
4\. This feature is ideal for creating longer works by extending existing music  
5\. uploadUrl parameter specifies the upload location for audio files; provide a valid URL.

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json post /api/v1/generate/upload-extend  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/generate/upload-extend:  
    post:  
      summary: Upload And Extend Audio  
      operationId: upload-and-extend-audio  
      requestBody:  
        required: true  
        content:  
          application/json:  
            schema:  
              type: object  
              required:  
                \- uploadUrl  
                \- defaultParamFlag  
                \- callBackUrl  
                \- model  
              properties:  
                uploadUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL for uploading audio files, required regardless of  
                    whether defaultParamFlag is true or false. Ensure the  
                    uploaded audio does not exceed 8 minutes in length.  
                    \*\*Note\*\*: When using the V4\_5ALL model, the uploaded audio  
                    file must not exceed \*\*1 minute\*\* in length.  
                  example: https://storage.example.com/upload  
                defaultParamFlag:  
                  type: boolean  
                  description: \>-  
                    Enable custom mode for advanced audio generation settings.  

                    \- Set to \`true\` to use custom parameter mode (requires  
                    \`style\`, \`title\`, and \`uploadUrl\`; if \`instrumental\` is  
                    \`false\`, \`uploadUrl\` and \`prompt\` are required). If  
                    \`instrumental\` is \`false\`, the prompt will be strictly used  
                    as lyrics.  

                    \- Set to \`false\` to use non-custom mode (only \`uploadUrl\`  
                    required). Lyrics will be automatically generated based on  
                    the prompt.  
                  example: true  
                instrumental:  
                  type: boolean  
                  description: \>-  
                    Determines whether the audio is instrumental (without  
                    lyrics).  

                    \- In custom parameter mode (\`defaultParamFlag: true\`):    
                      \- If \`true\`: only \`style\`, \`title\`, and \`uploadUrl\` are required.    
                      \- If \`false\`: \`style\`, \`title\`, \`prompt\` (\`prompt\` will be used as exact lyrics), and \`uploadUrl\` are required.    
                    \- In non-custom parameter mode (\`defaultParamFlag: false\`):  
                    does not affect required fields (only \`uploadUrl\` needed).  
                    If \`false\`, lyrics will be automatically generated.  
                  example: true  
                prompt:  
                  type: string  
                  description: \>-  
                    Description of how the music should be extended. Required  
                    when defaultParamFlag is true. Character limits by model:    
                      \- \*\*V4\*\*: Maximum 3000 characters    
                      \- \*\*V4\_5, V4\_5PLUS, V4\_5ALL & V5\*\*: Maximum 5000 characters  
                  example: Extend the music with more relaxing notes  
                style:  
                  type: string  
                  description: \>-  
                    Music style, e.g., Jazz, Classical, Electronic. Character  
                    limits by model:    
                      \- \*\*V4\*\*: Maximum 200 characters    
                      \- \*\*V4\_5, V4\_5PLUS, V4\_5ALL & V5\*\*: Maximum 1000 characters  
                  example: Classical  
                title:  
                  type: string  
                  description: |-  
                    Music title. Character limits by model:    
                      \- \*\*V4 & V4\_5ALL\*\*: Maximum 80 characters    
                      \- \*\*V4\_5, V4\_5PLUS & V5\*\*: Maximum 100 characters  
                  example: Peaceful Piano Extended  
                continueAt:  
                  type: number  
                  description: \>-  
                    The time point (in seconds) from which to start extending  
                    the music.  

                    \- Required when \`defaultParamFlag\` is \`true\`.  

                    \- Value range: greater than 0 and less than the total  
                    duration of the uploaded audio.  

                    \- Specifies the position in the original track where the  
                    extension should begin.  
                  example: 60  
                personaId:  
                  type: string  
                  description: \>-  
                    Only available when Custom Mode (\`customMode: true\`) is  
                    enabled. Persona ID to apply to the generated music.  
                    Optional. Use this to apply a specific persona style to your  
                    music generation. 

                    To generate a persona ID, use the \[Generate  
                    Persona\](https://docs.sunoapi.org/suno-api/generate-persona)  
                    endpoint to create a personalized music Persona based on  
                    generated music.  
                  example: persona\_123  
                model:  
                  type: string  
                  description: \>-  
                    Model version to use, must be consistent with the source  
                    audio  
                  enum:  
                    \- V4  
                    \- V4\_5  
                    \- V4\_5PLUS  
                    \- V4\_5ALL  
                    \- V5  
                  example: V4\_5ALL  
                negativeTags:  
                  type: string  
                  description: Music styles to exclude from generation  
                  example: Relaxing Piano  
                vocalGender:  
                  type: string  
                  description: Preferred vocal gender for generated vocals. Optional.  
                  enum:  
                    \- m  
                    \- f  
                  example: m  
                styleWeight:  
                  type: number  
                  description: Weight of the provided style guidance. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                weirdnessConstraint:  
                  type: number  
                  description: Constraint on creative deviation/novelty. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                audioWeight:  
                  type: number  
                  description: \>-  
                    Weight of the input audio influence (where applicable).  
                    Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                callBackUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL to receive task completion notifications when music  
                    extension is complete.

                    For detailed callback format and implementation guide, see  
                    \[Upload and Extend Audio  
                    Callbacks\](https://docs.sunoapi.org/suno-api/upload-and-extend-audio-callbacks)

                    \- Alternatively, you can use the get music generation  
                    details endpoint to poll task status  
                  example: https://api.example.com/callback  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- $ref: '\#/components/schemas/ApiResponse'  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID for tracking task status  
                            example: 5c79\*\*\*\*be8e  
        '500':  
          $ref: '\#/components/responses/Error'  
      callbacks:  
        audioExtend:  
          '{$request.body\#/callBackUrl}':  
            post:  
              description: \>-  
                System will call this callback when audio generation is  
                complete.

                \#\#\# Callback Example

                \`\`\`json

                {  
                  "code": 200,  
                  "msg": "All generated successfully.",  
                  "data": {  
                    "callbackType": "complete",  
                    "task\_id": "2fac\*\*\*\*9f72",  
                    "data": \[  
                      {  
                        "id": "8551\*\*\*\*662c",  
                        "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "prompt": "\[Verse\] Night city lights shining bright",  
                        "model\_name": "chirp-v3-5",  
                        "title": "Iron Man",  
                        "tags": "electrifying, rock",  
                        "createTime": "2025-01-01 00:00:00",  
                        "duration": 198.44  
                      }  
                    \]  
                  }  
                }

                \`\`\`  
              requestBody:  
                content:  
                  application/json:  
                    schema:  
                      type: object  
                      properties:  
                        code:  
                          type: integer  
                          description: Status code  
                          example: 200  
                        msg:  
                          type: string  
                          description: Response message  
                          example: All generated successfully  
                        data:  
                          type: object  
                          properties:  
                            callbackType:  
                              type: string  
                              description: \>-  
                                Callback type: text (text generation complete),  
                                first (first track complete), complete (all  
                                tracks complete)  
                              enum:  
                                \- text  
                                \- first  
                                \- complete  
                            task\_id:  
                              type: string  
                              description: Task ID  
                            data:  
                              type: array  
                              items:  
                                type: object  
                                properties:  
                                  id:  
                                    type: string  
                                    description: Audio unique identifier (audioId)  
                                  audio\_url:  
                                    type: string  
                                    description: Audio file URL  
                                  source\_audio\_url:  
                                    type: string  
                                    description: Original audio file URL  
                                  stream\_audio\_url:  
                                    type: string  
                                    description: Streaming audio URL  
                                  source\_stream\_audio\_url:  
                                    type: string  
                                    description: Original streaming audio URL  
                                  image\_url:  
                                    type: string  
                                    description: Cover image URL  
                                  source\_image\_url:  
                                    type: string  
                                    description: Original cover image URL  
                                  prompt:  
                                    type: string  
                                    description: Generation prompt/lyrics  
                                  model\_name:  
                                    type: string  
                                    description: Model name used  
                                  title:  
                                    type: string  
                                    description: Music title  
                                  tags:  
                                    type: string  
                                    description: Music tags  
                                  createTime:  
                                    type: string  
                                    description: Creation time  
                                    format: date-time  
                                  duration:  
                                    type: number  
                                    description: Audio duration (seconds)  
              responses:  
                '200':  
                  description: Callback received successfully  
components:  
  schemas:  
    ApiResponse:  
      type: object  
      properties:  
        code:  
          type: integer  
          description: |-  
            \# Status Codes

            \- ✅ 200 \- Request successful  
            \- ⚠️ 400 \- Invalid parameters  
            \- ⚠️ 401 \- Unauthorized access  
            \- ⚠️ 404 \- Invalid request method or path  
            \- ⚠️ 405 \- Rate limit exceeded  
            \- ⚠️ 413 \- Theme or prompt too long  
            \- ⚠️ 429 \- Insufficient credits  
            \- ⚠️ 430 \- Your call frequency is too high. Please try again later.   
            \- ⚠️ 455 \- System maintenance  
            \- ❌ 500 \- Server error  
          example: 200  
          enum:  
            \- 200  
            \- 400  
            \- 401  
            \- 404  
            \- 405  
            \- 413  
            \- 429  
            \- 430  
            \- 455  
            \- 500  
        msg:  
          type: string  
          description: Error message when code \!= 200  
          example: success  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`  
\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Upload And Extend Audio

\> This API extends audio tracks while preserving the original style of the audio track. It includes Suno's upload functionality, allowing users to upload audio files for processing. The expected result is a longer track that seamlessly continues the input style.

\#\#\# Parameter Usage Guide

\* When defaultParamFlag is true (Custom Parameters):  
  \* If instrumental is true: style, title, and uploadUrl are required  
  \* If instrumental is false: style, prompt, title, and uploadUrl are required  
  \* prompt length limit by model:  
    \* \*\*V4\*\*: Maximum 3000 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL & V5\*\*: Maximum 5000 characters  
  \* style length limit by model:  
    \* \*\*V4\*\*: Maximum 200 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS, V4\\\_5ALL & V5\*\*: Maximum 1000 characters  
  \* title length limit by model:  
    \* \*\*V4 & V4\\\_5ALL\*\*: Maximum 80 characters  
    \* \*\*V4\\\_5, V4\\\_5PLUS & V5\*\*: Maximum 100 characters  
  \* continueAt: the time point in seconds from which to start extending (must be greater than 0 and less than the uploaded audio duration)  
  \* uploadUrl: specifies the upload location for audio files; ensure uploaded audio does not exceed 8 minutes.  
    \* \*\*Important\*\*: When using the \*\*V4\\\_5ALL\*\* model, the uploaded audio file must not exceed \*\*1 minute\*\* in length.  
\* When defaultParamFlag is false (Default Parameters):  
  \* Regardless of instrumental setting, only uploadUrl and prompt are required  
  \* Other parameters will use the original audio's parameters

\#\#\# Developer Notes

1\. Generated files will be retained for 14 days  
2\. Model version must be consistent with the source music  
3\. \*\*V4\\\_5ALL Model Upload Limit\*\*: When using the V4\\\_5ALL model, the uploaded audio file must not exceed \*\*1 minute\*\* in length.  
4\. This feature is ideal for creating longer works by extending existing music  
5\. uploadUrl parameter specifies the upload location for audio files; provide a valid URL.

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json post /api/v1/generate/upload-extend  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/generate/upload-extend:  
    post:  
      summary: Upload And Extend Audio  
      operationId: upload-and-extend-audio  
      requestBody:  
        required: true  
        content:  
          application/json:  
            schema:  
              type: object  
              required:  
                \- uploadUrl  
                \- defaultParamFlag  
                \- callBackUrl  
                \- model  
              properties:  
                uploadUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL for uploading audio files, required regardless of  
                    whether defaultParamFlag is true or false. Ensure the  
                    uploaded audio does not exceed 8 minutes in length.  
                    \*\*Note\*\*: When using the V4\_5ALL model, the uploaded audio  
                    file must not exceed \*\*1 minute\*\* in length.  
                  example: https://storage.example.com/upload  
                defaultParamFlag:  
                  type: boolean  
                  description: \>-  
                    Enable custom mode for advanced audio generation settings.  

                    \- Set to \`true\` to use custom parameter mode (requires  
                    \`style\`, \`title\`, and \`uploadUrl\`; if \`instrumental\` is  
                    \`false\`, \`uploadUrl\` and \`prompt\` are required). If  
                    \`instrumental\` is \`false\`, the prompt will be strictly used  
                    as lyrics.  

                    \- Set to \`false\` to use non-custom mode (only \`uploadUrl\`  
                    required). Lyrics will be automatically generated based on  
                    the prompt.  
                  example: true  
                instrumental:  
                  type: boolean  
                  description: \>-  
                    Determines whether the audio is instrumental (without  
                    lyrics).  

                    \- In custom parameter mode (\`defaultParamFlag: true\`):    
                      \- If \`true\`: only \`style\`, \`title\`, and \`uploadUrl\` are required.    
                      \- If \`false\`: \`style\`, \`title\`, \`prompt\` (\`prompt\` will be used as exact lyrics), and \`uploadUrl\` are required.    
                    \- In non-custom parameter mode (\`defaultParamFlag: false\`):  
                    does not affect required fields (only \`uploadUrl\` needed).  
                    If \`false\`, lyrics will be automatically generated.  
                  example: true  
                prompt:  
                  type: string  
                  description: \>-  
                    Description of how the music should be extended. Required  
                    when defaultParamFlag is true. Character limits by model:    
                      \- \*\*V4\*\*: Maximum 3000 characters    
                      \- \*\*V4\_5, V4\_5PLUS, V4\_5ALL & V5\*\*: Maximum 5000 characters  
                  example: Extend the music with more relaxing notes  
                style:  
                  type: string  
                  description: \>-  
                    Music style, e.g., Jazz, Classical, Electronic. Character  
                    limits by model:    
                      \- \*\*V4\*\*: Maximum 200 characters    
                      \- \*\*V4\_5, V4\_5PLUS, V4\_5ALL & V5\*\*: Maximum 1000 characters  
                  example: Classical  
                title:  
                  type: string  
                  description: |-  
                    Music title. Character limits by model:    
                      \- \*\*V4 & V4\_5ALL\*\*: Maximum 80 characters    
                      \- \*\*V4\_5, V4\_5PLUS & V5\*\*: Maximum 100 characters  
                  example: Peaceful Piano Extended  
                continueAt:  
                  type: number  
                  description: \>-  
                    The time point (in seconds) from which to start extending  
                    the music.  

                    \- Required when \`defaultParamFlag\` is \`true\`.  

                    \- Value range: greater than 0 and less than the total  
                    duration of the uploaded audio.  

                    \- Specifies the position in the original track where the  
                    extension should begin.  
                  example: 60  
                personaId:  
                  type: string  
                  description: \>-  
                    Only available when Custom Mode (\`customMode: true\`) is  
                    enabled. Persona ID to apply to the generated music.  
                    Optional. Use this to apply a specific persona style to your  
                    music generation. 

                    To generate a persona ID, use the \[Generate  
                    Persona\](https://docs.sunoapi.org/suno-api/generate-persona)  
                    endpoint to create a personalized music Persona based on  
                    generated music.  
                  example: persona\_123  
                model:  
                  type: string  
                  description: \>-  
                    Model version to use, must be consistent with the source  
                    audio  
                  enum:  
                    \- V4  
                    \- V4\_5  
                    \- V4\_5PLUS  
                    \- V4\_5ALL  
                    \- V5  
                  example: V4\_5ALL  
                negativeTags:  
                  type: string  
                  description: Music styles to exclude from generation  
                  example: Relaxing Piano  
                vocalGender:  
                  type: string  
                  description: Preferred vocal gender for generated vocals. Optional.  
                  enum:  
                    \- m  
                    \- f  
                  example: m  
                styleWeight:  
                  type: number  
                  description: Weight of the provided style guidance. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                weirdnessConstraint:  
                  type: number  
                  description: Constraint on creative deviation/novelty. Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                audioWeight:  
                  type: number  
                  description: \>-  
                    Weight of the input audio influence (where applicable).  
                    Range 0.00–1.00.  
                  minimum: 0  
                  maximum: 1  
                  multipleOf: 0.01  
                  example: 0.65  
                callBackUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL to receive task completion notifications when music  
                    extension is complete.

                    For detailed callback format and implementation guide, see  
                    \[Upload and Extend Audio  
                    Callbacks\](https://docs.sunoapi.org/suno-api/upload-and-extend-audio-callbacks)

                    \- Alternatively, you can use the get music generation  
                    details endpoint to poll task status  
                  example: https://api.example.com/callback  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- $ref: '\#/components/schemas/ApiResponse'  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID for tracking task status  
                            example: 5c79\*\*\*\*be8e  
        '500':  
          $ref: '\#/components/responses/Error'  
      callbacks:  
        audioExtend:  
          '{$request.body\#/callBackUrl}':  
            post:  
              description: \>-  
                System will call this callback when audio generation is  
                complete.

                \#\#\# Callback Example

                \`\`\`json

                {  
                  "code": 200,  
                  "msg": "All generated successfully.",  
                  "data": {  
                    "callbackType": "complete",  
                    "task\_id": "2fac\*\*\*\*9f72",  
                    "data": \[  
                      {  
                        "id": "8551\*\*\*\*662c",  
                        "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
                        "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
                        "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
                        "prompt": "\[Verse\] Night city lights shining bright",  
                        "model\_name": "chirp-v3-5",  
                        "title": "Iron Man",  
                        "tags": "electrifying, rock",  
                        "createTime": "2025-01-01 00:00:00",  
                        "duration": 198.44  
                      }  
                    \]  
                  }  
                }

                \`\`\`  
              requestBody:  
                content:  
                  application/json:  
                    schema:  
                      type: object  
                      properties:  
                        code:  
                          type: integer  
                          description: Status code  
                          example: 200  
                        msg:  
                          type: string  
                          description: Response message  
                          example: All generated successfully  
                        data:  
                          type: object  
                          properties:  
                            callbackType:  
                              type: string  
                              description: \>-  
                                Callback type: text (text generation complete),  
                                first (first track complete), complete (all  
                                tracks complete)  
                              enum:  
                                \- text  
                                \- first  
                                \- complete  
                            task\_id:  
                              type: string  
                              description: Task ID  
                            data:  
                              type: array  
                              items:  
                                type: object  
                                properties:  
                                  id:  
                                    type: string  
                                    description: Audio unique identifier (audioId)  
                                  audio\_url:  
                                    type: string  
                                    description: Audio file URL  
                                  source\_audio\_url:  
                                    type: string  
                                    description: Original audio file URL  
                                  stream\_audio\_url:  
                                    type: string  
                                    description: Streaming audio URL  
                                  source\_stream\_audio\_url:  
                                    type: string  
                                    description: Original streaming audio URL  
                                  image\_url:  
                                    type: string  
                                    description: Cover image URL  
                                  source\_image\_url:  
                                    type: string  
                                    description: Original cover image URL  
                                  prompt:  
                                    type: string  
                                    description: Generation prompt/lyrics  
                                  model\_name:  
                                    type: string  
                                    description: Model name used  
                                  title:  
                                    type: string  
                                    description: Music title  
                                  tags:  
                                    type: string  
                                    description: Music tags  
                                  createTime:  
                                    type: string  
                                    description: Creation time  
                                    format: date-time  
                                  duration:  
                                    type: number  
                                    description: Audio duration (seconds)  
              responses:  
                '200':  
                  description: Callback received successfully  
components:  
  schemas:  
    ApiResponse:  
      type: object  
      properties:  
        code:  
          type: integer  
          description: |-  
            \# Status Codes

            \- ✅ 200 \- Request successful  
            \- ⚠️ 400 \- Invalid parameters  
            \- ⚠️ 401 \- Unauthorized access  
            \- ⚠️ 404 \- Invalid request method or path  
            \- ⚠️ 405 \- Rate limit exceeded  
            \- ⚠️ 413 \- Theme or prompt too long  
            \- ⚠️ 429 \- Insufficient credits  
            \- ⚠️ 430 \- Your call frequency is too high. Please try again later.   
            \- ⚠️ 455 \- System maintenance  
            \- ❌ 500 \- Server error  
          example: 200  
          enum:  
            \- 200  
            \- 400  
            \- 401  
            \- 404  
            \- 405  
            \- 413  
            \- 429  
            \- 430  
            \- 455  
            \- 500  
        msg:  
          type: string  
          description: Error message when code \!= 200  
          example: success  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Add Instrumental Callbacks

\> When instrumental generation tasks are completed, the system will send results to your provided callback URL via POST request

When you submit a task to the Add Instrumental API, you can use the \`callBackUrl\` parameter to set a callback URL. When the task is completed, the system will automatically push the results to your specified address.

\#\# Callback Mechanism Overview

\<Info\>  
  The callback mechanism eliminates the need to poll the API for task status. The system will proactively push task completion results to your server.  
\</Info\>

\#\#\# Callback Timing

The system will send callback notifications in the following situations:

\* Instrumental generation task completed successfully  
\* Instrumental generation task failed  
\* Errors occurred during task processing

\#\#\# Callback Method

\* \*\*HTTP Method\*\*: POST  
\* \*\*Content Type\*\*: application/json  
\* \*\*Timeout Setting\*\*: 15 seconds

\#\# Callback Request Format

When the task is completed, the system will send a POST request to your \`callBackUrl\` in the following format:

\<CodeGroup\>  
  \`\`\`json Success Callback theme={null}  
  {  
    "code": 200,  
    "msg": "All generated successfully.",  
    "data": {  
      "callbackType": "complete",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": \[  
        {  
          "id": "8551\*\*\*\*662c",  
          "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "prompt": "\[Instrumental\] Relaxing piano melody",  
          "model\_name": "chirp-v3-5",  
          "title": "Relaxing Piano Instrumental",  
          "tags": "relaxing, piano, instrumental",  
          "createTime": "2025-01-01 00:00:00",  
          "duration": 198.44  
        }  
      \]  
    }  
  }  
  \`\`\`

  \`\`\`json Failure Callback theme={null}  
  {  
    "code": 400,  
    "msg": "Instrumental generation failed",  
    "data": {  
      "callbackType": "error",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": null  
    }  
  }  
  \`\`\`  
\</CodeGroup\>

\#\# Status Code Description

\<ParamField path="code" type="integer" required\>  
  Callback status code indicating task processing result:

  | Status Code | Description                                            |  
  | \----------- | \------------------------------------------------------ |  
  | 200         | Success \- Instrumental generation completed            |  
  | 400         | Bad Request \- Parameter error, content violation, etc. |  
  | 451         | Download Failed \- Unable to download related files     |  
  | 500         | Server Error \- Please try again later                  |  
\</ParamField\>

\<ParamField path="msg" type="string" required\>  
  Status message providing detailed status description  
\</ParamField\>

\<ParamField path="data.callbackType" type="string" required\>  
  Callback type indicating the current callback stage:

  \* \`text\`: Text generation completed  
  \* \`first\`: First track completed  
  \* \`complete\`: All tracks completed  
  \* \`error\`: Task failed  
\</ParamField\>

\<ParamField path="data.task\_id" type="string" required\>  
  Task ID, consistent with the taskId returned when you submitted the task  
\</ParamField\>

\<ParamField path="data.data" type="array"\>  
  Instrumental generation result information, returned on success  
\</ParamField\>

\<ParamField path="data.data\[\].id" type="string"\>  
  Audio unique identifier (audioId)  
\</ParamField\>

\<ParamField path="data.data\[\].audio\_url" type="string"\>  
  Generated instrumental audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_audio\_url" type="string"\>  
  Original instrumental audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].stream\_audio\_url" type="string"\>  
  Streaming instrumental audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_stream\_audio\_url" type="string"\>  
  Original streaming instrumental audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].image\_url" type="string"\>  
  Cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_image\_url" type="string"\>  
  Original cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].prompt" type="string"\>  
  Generation prompt describing the instrumental  
\</ParamField\>

\<ParamField path="data.data\[\].model\_name" type="string"\>  
  Model name used for generation  
\</ParamField\>

\<ParamField path="data.data\[\].title" type="string"\>  
  Instrumental track title  
\</ParamField\>

\<ParamField path="data.data\[\].tags" type="string"\>  
  Instrumental track tags  
\</ParamField\>

\<ParamField path="data.data\[\].createTime" type="string"\>  
  Creation time  
\</ParamField\>

\<ParamField path="data.data\[\].duration" type="number"\>  
  Audio duration (seconds)  
\</ParamField\>

\#\# Callback Reception Examples

Here are example codes for receiving callbacks in popular programming languages:

\<Tabs\>  
  \<Tab title="Node.js"\>  
    \`\`\`javascript  theme={null}  
    const express \= require('express');  
    const app \= express();

    app.use(express.json());

    app.post('/add-instrumental-callback', (req, res) \=\> {  
      const { code, msg, data } \= req.body;  
        
      console.log('Received instrumental generation callback:', {  
        taskId: data.task\_id,  
        callbackType: data.callbackType,  
        status: code,  
        message: msg  
      });  
        
      if (code \=== 200\) {  
        // Task completed successfully  
        console.log('Instrumental generation completed');  
        const instrumentalData \= data.data || \[\];  
          
        console.log(\`Generated ${instrumentalData.length} instrumental tracks:\`);  
        instrumentalData.forEach((instrumental, index) \=\> {  
          console.log(\`Instrumental ${index \+ 1}:\`);  
          console.log(\`  Title: ${instrumental.title}\`);  
          console.log(\`  Duration: ${instrumental.duration} seconds\`);  
          console.log(\`  Tags: ${instrumental.tags}\`);  
          console.log(\`  Audio URL: ${instrumental.audio\_url}\`);  
          console.log(\`  Cover URL: ${instrumental.image\_url}\`);  
        });  
          
        // Process generated instrumental  
        // Can download audio files, save locally, etc.  
          
      } else {  
        // Task failed  
        console.log('Instrumental generation failed:', msg);  
          
        // Handle failure cases...  
        if (code \=== 400\) {  
          console.log('Parameter error or content violation');  
        } else if (code \=== 451\) {  
          console.log('File download failed');  
        } else if (code \=== 500\) {  
          console.log('Server internal error');  
        }  
      }  
        
      // Return 200 status code to confirm callback received  
      res.status(200).json({ status: 'received' });  
    });

    app.listen(3000, () \=\> {  
      console.log('Callback server running on port 3000');  
    });  
    \`\`\`  
  \</Tab\>

  \<Tab title="Python"\>  
    \`\`\`python  theme={null}  
    from flask import Flask, request, jsonify  
    import requests

    app \= Flask(\_\_name\_\_)

    @app.route('/add-instrumental-callback', methods=\['POST'\])  
    def handle\_callback():  
        data \= request.json  
          
        code \= data.get('code')  
        msg \= data.get('msg')  
        callback\_data \= data.get('data', {})  
        task\_id \= callback\_data.get('task\_id')  
        callback\_type \= callback\_data.get('callbackType')  
        instrumental\_data \= callback\_data.get('data', \[\])  
          
        print(f"Received instrumental generation callback: {task\_id}, type: {callback\_type}, status: {code}, message: {msg}")  
          
        if code \== 200:  
            \# Task completed successfully  
            print("Instrumental generation completed")  
              
            print(f"Generated {len(instrumental\_data)} instrumental tracks:")  
            for i, instrumental in enumerate(instrumental\_data):  
                print(f"Instrumental {i \+ 1}:")  
                print(f"  Title: {instrumental.get('title')}")  
                print(f"  Duration: {instrumental.get('duration')} seconds")  
                print(f"  Tags: {instrumental.get('tags')}")  
                print(f"  Audio URL: {instrumental.get('audio\_url')}")  
                print(f"  Cover URL: {instrumental.get('image\_url')}")  
                  
                \# Download audio file example  
                try:  
                    audio\_url \= instrumental.get('audio\_url')  
                    if audio\_url:  
                        response \= requests.get(audio\_url)  
                        if response.status\_code \== 200:  
                            filename \= f"generated\_instrumental\_{task\_id}\_{i \+ 1}.mp3"  
                            with open(filename, "wb") as f:  
                                f.write(response.content)  
                            print(f"Instrumental saved as {filename}")  
                except Exception as e:  
                    print(f"Audio download failed: {e}")  
                      
        else:  
            \# Task failed  
            print(f"Instrumental generation failed: {msg}")  
              
            \# Handle failure cases...  
            if code \== 400:  
                print("Parameter error or content violation")  
            elif code \== 451:  
                print("File download failed")  
            elif code \== 500:  
                print("Server internal error")  
          
        \# Return 200 status code to confirm callback received  
        return jsonify({'status': 'received'}), 200

    if \_\_name\_\_ \== '\_\_main\_\_':  
        app.run(host='0.0.0.0', port=3000)  
    \`\`\`  
  \</Tab\>

  \<Tab title="PHP"\>  
    \`\`\`php  theme={null}  
    \<?php  
    header('Content-Type: application/json');

    // Get POST data  
    $input \= file\_get\_contents('php://input');  
    $data \= json\_decode($input, true);

    $code \= $data\['code'\] ?? null;  
    $msg \= $data\['msg'\] ?? '';  
    $callbackData \= $data\['data'\] ?? \[\];  
    $taskId \= $callbackData\['task\_id'\] ?? '';  
    $callbackType \= $callbackData\['callbackType'\] ?? '';  
    $instrumentalData \= $callbackData\['data'\] ?? \[\];

    error\_log("Received instrumental generation callback: $taskId, type: $callbackType, status: $code, message: $msg");

    if ($code \=== 200\) {  
        // Task completed successfully  
        error\_log("Instrumental generation completed");  
          
        error\_log("Generated " . count($instrumentalData) . " instrumental tracks:");  
        foreach ($instrumentalData as $index \=\> $instrumental) {  
            error\_log("Instrumental " . ($index \+ 1\) . ":");  
            error\_log("  Title: " . ($instrumental\['title'\] ?? ''));  
            error\_log("  Duration: " . ($instrumental\['duration'\] ?? 0\) . " seconds");  
            error\_log("  Tags: " . ($instrumental\['tags'\] ?? ''));  
            error\_log("  Audio URL: " . ($instrumental\['audio\_url'\] ?? ''));  
            error\_log("  Cover URL: " . ($instrumental\['image\_url'\] ?? ''));  
              
            // Download audio file example  
            try {  
                $audioUrl \= $instrumental\['audio\_url'\] ?? '';  
                if ($audioUrl) {  
                    $audioContent \= file\_get\_contents($audioUrl);  
                    if ($audioContent \!== false) {  
                        $filename \= "generated\_instrumental\_{$taskId}\_" . ($index \+ 1\) . ".mp3";  
                        file\_put\_contents($filename, $audioContent);  
                        error\_log("Instrumental saved as $filename");  
                    }  
                }  
            } catch (Exception $e) {  
                error\_log("Audio download failed: " . $e-\>getMessage());  
            }  
        }  
          
    } else {  
        // Task failed  
        error\_log("Instrumental generation failed: $msg");  
          
        // Handle failure cases...  
        if ($code \=== 400\) {  
            error\_log("Parameter error or content violation");  
        } elseif ($code \=== 451\) {  
            error\_log("File download failed");  
        } elseif ($code \=== 500\) {  
            error\_log("Server internal error");  
        }  
    }

    // Return 200 status code to confirm callback received  
    http\_response\_code(200);  
    echo json\_encode(\['status' \=\> 'received'\]);  
    ?\>  
    \`\`\`  
  \</Tab\>  
\</Tabs\>

\#\# Best Practices

\<Tip\>  
  \#\#\# Callback URL Configuration Recommendations

  1\. \*\*Use HTTPS\*\*: Ensure your callback URL uses HTTPS protocol for secure data transmission  
  2\. \*\*Verify Source\*\*: Verify the legitimacy of the request source in callback processing  
  3\. \*\*Idempotent Processing\*\*: The same taskId may receive multiple callbacks, ensure processing logic is idempotent  
  4\. \*\*Quick Response\*\*: Callback processing should return a 200 status code as quickly as possible to avoid timeout  
  5\. \*\*Asynchronous Processing\*\*: Complex business logic should be processed asynchronously to avoid blocking callback response  
  6\. \*\*Audio Processing\*\*: Audio download and processing should be done in asynchronous tasks to avoid blocking callback response  
\</Tip\>

\<Warning\>  
  \#\#\# Important Reminders

  \* Callback URL must be a publicly accessible address  
  \* Server must respond within 15 seconds, otherwise it will be considered a timeout  
  \* If 3 consecutive retries fail, the system will stop sending callbacks  
  \* Please ensure the stability of callback processing logic to avoid callback failures due to exceptions  
  \* Generated audio URLs may have time limits, recommend downloading and saving promptly  
  \* Pay attention to content policy compliance to avoid generation failures due to policy violations  
\</Warning\>

\#\# Troubleshooting

If you do not receive callback notifications, please check the following:

\<AccordionGroup\>  
  \<Accordion title="Network Connection Issues"\>  
    \* Confirm that the callback URL is accessible from the public network  
    \* Check firewall settings to ensure inbound requests are not blocked  
    \* Verify that domain name resolution is correct  
  \</Accordion\>

  \<Accordion title="Server Response Issues"\>  
    \* Ensure the server returns HTTP 200 status code within 15 seconds  
    \* Check server logs for error messages  
    \* Verify that the interface path and HTTP method are correct  
  \</Accordion\>

  \<Accordion title="Content Format Issues"\>  
    \* Confirm that the received POST request body is in JSON format  
    \* Check that Content-Type is application/json  
    \* Verify that JSON parsing is correct  
  \</Accordion\>

  \<Accordion title="Audio Processing Issues"\>  
    \* Confirm that audio URLs are accessible  
    \* Check audio download permissions and network connections  
    \* Verify audio save paths and permissions  
    \* Note whether audio content complies with content policies  
  \</Accordion\>  
\</AccordionGroup\>

\#\# Alternative Solution

If you cannot use the callback mechanism, you can also use polling:

\<Card title="Poll Query Results" icon="radar" href="/suno-api/get-music-generation-details"\>  
  Use the get music generation details endpoint to regularly query task status. We recommend querying every 30 seconds.  
\</Card\>

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Add Instrumental Callbacks

\> When instrumental generation tasks are completed, the system will send results to your provided callback URL via POST request

When you submit a task to the Add Instrumental API, you can use the \`callBackUrl\` parameter to set a callback URL. When the task is completed, the system will automatically push the results to your specified address.

\#\# Callback Mechanism Overview

\<Info\>  
  The callback mechanism eliminates the need to poll the API for task status. The system will proactively push task completion results to your server.  
\</Info\>

\#\#\# Callback Timing

The system will send callback notifications in the following situations:

\* Instrumental generation task completed successfully  
\* Instrumental generation task failed  
\* Errors occurred during task processing

\#\#\# Callback Method

\* \*\*HTTP Method\*\*: POST  
\* \*\*Content Type\*\*: application/json  
\* \*\*Timeout Setting\*\*: 15 seconds

\#\# Callback Request Format

When the task is completed, the system will send a POST request to your \`callBackUrl\` in the following format:

\<CodeGroup\>  
  \`\`\`json Success Callback theme={null}  
  {  
    "code": 200,  
    "msg": "All generated successfully.",  
    "data": {  
      "callbackType": "complete",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": \[  
        {  
          "id": "8551\*\*\*\*662c",  
          "audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "source\_audio\_url": "https://example.cn/\*\*\*\*.mp3",  
          "stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "source\_stream\_audio\_url": "https://example.cn/\*\*\*\*",  
          "image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "source\_image\_url": "https://example.cn/\*\*\*\*.jpeg",  
          "prompt": "\[Instrumental\] Relaxing piano melody",  
          "model\_name": "chirp-v3-5",  
          "title": "Relaxing Piano Instrumental",  
          "tags": "relaxing, piano, instrumental",  
          "createTime": "2025-01-01 00:00:00",  
          "duration": 198.44  
        }  
      \]  
    }  
  }  
  \`\`\`

  \`\`\`json Failure Callback theme={null}  
  {  
    "code": 400,  
    "msg": "Instrumental generation failed",  
    "data": {  
      "callbackType": "error",  
      "task\_id": "2fac\*\*\*\*9f72",  
      "data": null  
    }  
  }  
  \`\`\`  
\</CodeGroup\>

\#\# Status Code Description

\<ParamField path="code" type="integer" required\>  
  Callback status code indicating task processing result:

  | Status Code | Description                                            |  
  | \----------- | \------------------------------------------------------ |  
  | 200         | Success \- Instrumental generation completed            |  
  | 400         | Bad Request \- Parameter error, content violation, etc. |  
  | 451         | Download Failed \- Unable to download related files     |  
  | 500         | Server Error \- Please try again later                  |  
\</ParamField\>

\<ParamField path="msg" type="string" required\>  
  Status message providing detailed status description  
\</ParamField\>

\<ParamField path="data.callbackType" type="string" required\>  
  Callback type indicating the current callback stage:

  \* \`text\`: Text generation completed  
  \* \`first\`: First track completed  
  \* \`complete\`: All tracks completed  
  \* \`error\`: Task failed  
\</ParamField\>

\<ParamField path="data.task\_id" type="string" required\>  
  Task ID, consistent with the taskId returned when you submitted the task  
\</ParamField\>

\<ParamField path="data.data" type="array"\>  
  Instrumental generation result information, returned on success  
\</ParamField\>

\<ParamField path="data.data\[\].id" type="string"\>  
  Audio unique identifier (audioId)  
\</ParamField\>

\<ParamField path="data.data\[\].audio\_url" type="string"\>  
  Generated instrumental audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_audio\_url" type="string"\>  
  Original instrumental audio file URL  
\</ParamField\>

\<ParamField path="data.data\[\].stream\_audio\_url" type="string"\>  
  Streaming instrumental audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_stream\_audio\_url" type="string"\>  
  Original streaming instrumental audio URL  
\</ParamField\>

\<ParamField path="data.data\[\].image\_url" type="string"\>  
  Cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].source\_image\_url" type="string"\>  
  Original cover image URL  
\</ParamField\>

\<ParamField path="data.data\[\].prompt" type="string"\>  
  Generation prompt describing the instrumental  
\</ParamField\>

\<ParamField path="data.data\[\].model\_name" type="string"\>  
  Model name used for generation  
\</ParamField\>

\<ParamField path="data.data\[\].title" type="string"\>  
  Instrumental track title  
\</ParamField\>

\<ParamField path="data.data\[\].tags" type="string"\>  
  Instrumental track tags  
\</ParamField\>

\<ParamField path="data.data\[\].createTime" type="string"\>  
  Creation time  
\</ParamField\>

\<ParamField path="data.data\[\].duration" type="number"\>  
  Audio duration (seconds)  
\</ParamField\>

\#\# Callback Reception Examples

Here are example codes for receiving callbacks in popular programming languages:

\<Tabs\>  
  \<Tab title="Node.js"\>  
    \`\`\`javascript  theme={null}  
    const express \= require('express');  
    const app \= express();

    app.use(express.json());

    app.post('/add-instrumental-callback', (req, res) \=\> {  
      const { code, msg, data } \= req.body;  
        
      console.log('Received instrumental generation callback:', {  
        taskId: data.task\_id,  
        callbackType: data.callbackType,  
        status: code,  
        message: msg  
      });  
        
      if (code \=== 200\) {  
        // Task completed successfully  
        console.log('Instrumental generation completed');  
        const instrumentalData \= data.data || \[\];  
          
        console.log(\`Generated ${instrumentalData.length} instrumental tracks:\`);  
        instrumentalData.forEach((instrumental, index) \=\> {  
          console.log(\`Instrumental ${index \+ 1}:\`);  
          console.log(\`  Title: ${instrumental.title}\`);  
          console.log(\`  Duration: ${instrumental.duration} seconds\`);  
          console.log(\`  Tags: ${instrumental.tags}\`);  
          console.log(\`  Audio URL: ${instrumental.audio\_url}\`);  
          console.log(\`  Cover URL: ${instrumental.image\_url}\`);  
        });  
          
        // Process generated instrumental  
        // Can download audio files, save locally, etc.  
          
      } else {  
        // Task failed  
        console.log('Instrumental generation failed:', msg);  
          
        // Handle failure cases...  
        if (code \=== 400\) {  
          console.log('Parameter error or content violation');  
        } else if (code \=== 451\) {  
          console.log('File download failed');  
        } else if (code \=== 500\) {  
          console.log('Server internal error');  
        }  
      }  
        
      // Return 200 status code to confirm callback received  
      res.status(200).json({ status: 'received' });  
    });

    app.listen(3000, () \=\> {  
      console.log('Callback server running on port 3000');  
    });  
    \`\`\`  
  \</Tab\>

  \<Tab title="Python"\>  
    \`\`\`python  theme={null}  
    from flask import Flask, request, jsonify  
    import requests

    app \= Flask(\_\_name\_\_)

    @app.route('/add-instrumental-callback', methods=\['POST'\])  
    def handle\_callback():  
        data \= request.json  
          
        code \= data.get('code')  
        msg \= data.get('msg')  
        callback\_data \= data.get('data', {})  
        task\_id \= callback\_data.get('task\_id')  
        callback\_type \= callback\_data.get('callbackType')  
        instrumental\_data \= callback\_data.get('data', \[\])  
          
        print(f"Received instrumental generation callback: {task\_id}, type: {callback\_type}, status: {code}, message: {msg}")  
          
        if code \== 200:  
            \# Task completed successfully  
            print("Instrumental generation completed")  
              
            print(f"Generated {len(instrumental\_data)} instrumental tracks:")  
            for i, instrumental in enumerate(instrumental\_data):  
                print(f"Instrumental {i \+ 1}:")  
                print(f"  Title: {instrumental.get('title')}")  
                print(f"  Duration: {instrumental.get('duration')} seconds")  
                print(f"  Tags: {instrumental.get('tags')}")  
                print(f"  Audio URL: {instrumental.get('audio\_url')}")  
                print(f"  Cover URL: {instrumental.get('image\_url')}")  
                  
                \# Download audio file example  
                try:  
                    audio\_url \= instrumental.get('audio\_url')  
                    if audio\_url:  
                        response \= requests.get(audio\_url)  
                        if response.status\_code \== 200:  
                            filename \= f"generated\_instrumental\_{task\_id}\_{i \+ 1}.mp3"  
                            with open(filename, "wb") as f:  
                                f.write(response.content)  
                            print(f"Instrumental saved as {filename}")  
                except Exception as e:  
                    print(f"Audio download failed: {e}")  
                      
        else:  
            \# Task failed  
            print(f"Instrumental generation failed: {msg}")  
              
            \# Handle failure cases...  
            if code \== 400:  
                print("Parameter error or content violation")  
            elif code \== 451:  
                print("File download failed")  
            elif code \== 500:  
                print("Server internal error")  
          
        \# Return 200 status code to confirm callback received  
        return jsonify({'status': 'received'}), 200

    if \_\_name\_\_ \== '\_\_main\_\_':  
        app.run(host='0.0.0.0', port=3000)  
    \`\`\`  
  \</Tab\>

  \<Tab title="PHP"\>  
    \`\`\`php  theme={null}  
    \<?php  
    header('Content-Type: application/json');

    // Get POST data  
    $input \= file\_get\_contents('php://input');  
    $data \= json\_decode($input, true);

    $code \= $data\['code'\] ?? null;  
    $msg \= $data\['msg'\] ?? '';  
    $callbackData \= $data\['data'\] ?? \[\];  
    $taskId \= $callbackData\['task\_id'\] ?? '';  
    $callbackType \= $callbackData\['callbackType'\] ?? '';  
    $instrumentalData \= $callbackData\['data'\] ?? \[\];

    error\_log("Received instrumental generation callback: $taskId, type: $callbackType, status: $code, message: $msg");

    if ($code \=== 200\) {  
        // Task completed successfully  
        error\_log("Instrumental generation completed");  
          
        error\_log("Generated " . count($instrumentalData) . " instrumental tracks:");  
        foreach ($instrumentalData as $index \=\> $instrumental) {  
            error\_log("Instrumental " . ($index \+ 1\) . ":");  
            error\_log("  Title: " . ($instrumental\['title'\] ?? ''));  
            error\_log("  Duration: " . ($instrumental\['duration'\] ?? 0\) . " seconds");  
            error\_log("  Tags: " . ($instrumental\['tags'\] ?? ''));  
            error\_log("  Audio URL: " . ($instrumental\['audio\_url'\] ?? ''));  
            error\_log("  Cover URL: " . ($instrumental\['image\_url'\] ?? ''));  
              
            // Download audio file example  
            try {  
                $audioUrl \= $instrumental\['audio\_url'\] ?? '';  
                if ($audioUrl) {  
                    $audioContent \= file\_get\_contents($audioUrl);  
                    if ($audioContent \!== false) {  
                        $filename \= "generated\_instrumental\_{$taskId}\_" . ($index \+ 1\) . ".mp3";  
                        file\_put\_contents($filename, $audioContent);  
                        error\_log("Instrumental saved as $filename");  
                    }  
                }  
            } catch (Exception $e) {  
                error\_log("Audio download failed: " . $e-\>getMessage());  
            }  
        }  
          
    } else {  
        // Task failed  
        error\_log("Instrumental generation failed: $msg");  
          
        // Handle failure cases...  
        if ($code \=== 400\) {  
            error\_log("Parameter error or content violation");  
        } elseif ($code \=== 451\) {  
            error\_log("File download failed");  
        } elseif ($code \=== 500\) {  
            error\_log("Server internal error");  
        }  
    }

    // Return 200 status code to confirm callback received  
    http\_response\_code(200);  
    echo json\_encode(\['status' \=\> 'received'\]);  
    ?\>  
    \`\`\`  
  \</Tab\>  
\</Tabs\>

\#\# Best Practices

\<Tip\>  
  \#\#\# Callback URL Configuration Recommendations

  1\. \*\*Use HTTPS\*\*: Ensure your callback URL uses HTTPS protocol for secure data transmission  
  2\. \*\*Verify Source\*\*: Verify the legitimacy of the request source in callback processing  
  3\. \*\*Idempotent Processing\*\*: The same taskId may receive multiple callbacks, ensure processing logic is idempotent  
  4\. \*\*Quick Response\*\*: Callback processing should return a 200 status code as quickly as possible to avoid timeout  
  5\. \*\*Asynchronous Processing\*\*: Complex business logic should be processed asynchronously to avoid blocking callback response  
  6\. \*\*Audio Processing\*\*: Audio download and processing should be done in asynchronous tasks to avoid blocking callback response  
\</Tip\>

\<Warning\>  
  \#\#\# Important Reminders

  \* Callback URL must be a publicly accessible address  
  \* Server must respond within 15 seconds, otherwise it will be considered a timeout  
  \* If 3 consecutive retries fail, the system will stop sending callbacks  
  \* Please ensure the stability of callback processing logic to avoid callback failures due to exceptions  
  \* Generated audio URLs may have time limits, recommend downloading and saving promptly  
  \* Pay attention to content policy compliance to avoid generation failures due to policy violations  
\</Warning\>

\#\# Troubleshooting

If you do not receive callback notifications, please check the following:

\<AccordionGroup\>  
  \<Accordion title="Network Connection Issues"\>  
    \* Confirm that the callback URL is accessible from the public network  
    \* Check firewall settings to ensure inbound requests are not blocked  
    \* Verify that domain name resolution is correct  
  \</Accordion\>

  \<Accordion title="Server Response Issues"\>  
    \* Ensure the server returns HTTP 200 status code within 15 seconds  
    \* Check server logs for error messages  
    \* Verify that the interface path and HTTP method are correct  
  \</Accordion\>

  \<Accordion title="Content Format Issues"\>  
    \* Confirm that the received POST request body is in JSON format  
    \* Check that Content-Type is application/json  
    \* Verify that JSON parsing is correct  
  \</Accordion\>

  \<Accordion title="Audio Processing Issues"\>  
    \* Confirm that audio URLs are accessible  
    \* Check audio download permissions and network connections  
    \* Verify audio save paths and permissions  
    \* Note whether audio content complies with content policies  
  \</Accordion\>  
\</AccordionGroup\>

\#\# Alternative Solution

If you cannot use the callback mechanism, you can also use polling:

\<Card title="Poll Query Results" icon="radar" href="/suno-api/get-music-generation-details"\>  
  Use the get music generation details endpoint to regularly query task status. We recommend querying every 30 seconds.  
\</Card\>

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Create Music Video

\> Generate an MP4 video with visualizations for a music track.

\#\#\# Usage Guide

\* This endpoint creates a visual representation of your music track as an MP4 video  
\* Both taskId and audioId are required to identify the specific track  
\* Optional author and domainName parameters can be used to add branding

\#\#\# Developer Notes

1\. Generated video files are retained for 15 days  
2\. Videos include visual effects synchronized with the music  
3\. This feature is ideal for social media sharing, music promotion, or creating visual content  
4\. Videos maintain the same audio quality as the original track

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json post /api/v1/mp4/generate  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/mp4/generate:  
    post:  
      summary: Create Music Video  
      operationId: create-music-video  
      requestBody:  
        required: true  
        content:  
          application/json:  
            schema:  
              type: object  
              required:  
                \- taskId  
                \- audioId  
                \- callBackUrl  
              properties:  
                taskId:  
                  type: string  
                  description: \>-  
                    The task ID of the music generation task.  

                    \- Required. This identifies the task containing the audio to  
                    be converted to video.  

                    \- Both \`taskId\` and \`audioId\` are needed to identify the  
                    exact track.  
                  example: taskId\_774b9aa0422f  
                audioId:  
                  type: string  
                  description: \>-  
                    The ID of the specific track to convert to video.  

                    \- Required. This identifies which specific track within the  
                    task to convert.  

                    \- Both \`taskId\` and \`audioId\` are needed to identify the  
                    exact track.  
                  example: e231\*\*\*\*-\*\*\*\*-\*\*\*\*-\*\*\*\*-\*\*\*\*8cadc7dc  
                callBackUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL to receive video generation completion  
                    notification.  

                    \- Required.  

                    \- The callback will include a single downloadable URL for  
                    the generated MP4 video.

                    For detailed callback format and implementation guide, see  
                    \[Music Video Generation  
                    Callbacks\](https://docs.sunoapi.org/suno-api/create-music-video-callbacks)

                    \- Alternatively, you can use the get music video details  
                    endpoint to poll task status  
                  example: https://api.example.com/callback  
                author:  
                  type: string  
                  maxLength: 50  
                  description: \>-  
                    The artist or creator name to display on the video.  

                    \- Optional.  

                    \- Will be shown prominently in the video, typically at the  
                    beginning.  

                    \- Maximum 50 characters.  
                  example: Suno Artist  
                domainName:  
                  type: string  
                  maxLength: 50  
                  description: \>-  
                    The website or brand to display as watermark.  

                    \- Optional.  

                    \- Will appear as a subtle watermark at the bottom of the  
                    video.  

                    \- Maximum 50 characters.  
                  example: music.example.com  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- type: object  
                    properties:  
                      code:  
                        type: integer  
                        enum:  
                          \- 200  
                          \- 400  
                          \- 401  
                          \- 404  
                          \- 405  
                          \- 409  
                          \- 413  
                          \- 429  
                          \- 430  
                          \- 455  
                          \- 500  
                        description: \>-  
                          \# Status Codes

                          \- ✅ 200 \- Request successful

                          \- ⚠️ 400 \- Invalid parameters

                          \- ⚠️ 401 \- Unauthorized access

                          \- ⚠️ 404 \- Invalid request method or path

                          \- ⚠️ 405 \- Rate limit exceeded

                          \- ⚠️ 409 \- Conflict \- Mp4 record already exists

                          \- ⚠️ 413 \- Theme or prompt too long

                          \- ⚠️ 429 \- Insufficient credits

                          \- ⚠️ 430 \- Your call frequency is too high. Please try  
                          again later. 

                          \- ⚠️ 455 \- System maintenance

                          \- ❌ 500 \- Server error  
                      msg:  
                        type: string  
                        description: Error message when code \!= 200  
                        example: success  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID for tracking task status  
                            example: taskId\_774b9aa0422f  
        '500':  
          $ref: '\#/components/responses/Error'  
      callbacks:  
        mp4Generated:  
          '{$request.body\#/callBackUrl}':  
            post:  
              description: \>-  
                System will call this callback when MP4 video generation is  
                complete.

                \#\#\# Callback Example

                \`\`\`json

                {  
                  "code": 200,  
                  "msg": "MP4 generated successfully.",  
                  "data": {  
                    "task\_id": "taskId\_774b9aa0422f",  
                    "video\_url": "https://example.com/videos/video\_847715e66259.mp4"  
                  }  
                }

                \`\`\`  
              requestBody:  
                content:  
                  application/json:  
                    schema:  
                      type: object  
                      properties:  
                        code:  
                          type: integer  
                          description: Status code  
                          example: 200  
                        msg:  
                          type: string  
                          description: Response message  
                          example: MP4 generated successfully.  
                        data:  
                          type: object  
                          properties:  
                            task\_id:  
                              type: string  
                              description: Task ID  
                            video\_url:  
                              type: string  
                              description: Generated MP4 video URL  
              responses:  
                '200':  
                  description: Callback received successfully  
components:  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`

\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Create Music Video

\> Generate an MP4 video with visualizations for a music track.

\#\#\# Usage Guide

\* This endpoint creates a visual representation of your music track as an MP4 video  
\* Both taskId and audioId are required to identify the specific track  
\* Optional author and domainName parameters can be used to add branding

\#\#\# Developer Notes

1\. Generated video files are retained for 15 days  
2\. Videos include visual effects synchronized with the music  
3\. This feature is ideal for social media sharing, music promotion, or creating visual content  
4\. Videos maintain the same audio quality as the original track

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json post /api/v1/mp4/generate  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/mp4/generate:  
    post:  
      summary: Create Music Video  
      operationId: create-music-video  
      requestBody:  
        required: true  
        content:  
          application/json:  
            schema:  
              type: object  
              required:  
                \- taskId  
                \- audioId  
                \- callBackUrl  
              properties:  
                taskId:  
                  type: string  
                  description: \>-  
                    The task ID of the music generation task.  

                    \- Required. This identifies the task containing the audio to  
                    be converted to video.  

                    \- Both \`taskId\` and \`audioId\` are needed to identify the  
                    exact track.  
                  example: taskId\_774b9aa0422f  
                audioId:  
                  type: string  
                  description: \>-  
                    The ID of the specific track to convert to video.  

                    \- Required. This identifies which specific track within the  
                    task to convert.  

                    \- Both \`taskId\` and \`audioId\` are needed to identify the  
                    exact track.  
                  example: e231\*\*\*\*-\*\*\*\*-\*\*\*\*-\*\*\*\*-\*\*\*\*8cadc7dc  
                callBackUrl:  
                  type: string  
                  format: uri  
                  description: \>-  
                    The URL to receive video generation completion  
                    notification.  

                    \- Required.  

                    \- The callback will include a single downloadable URL for  
                    the generated MP4 video.

                    For detailed callback format and implementation guide, see  
                    \[Music Video Generation  
                    Callbacks\](https://docs.sunoapi.org/suno-api/create-music-video-callbacks)

                    \- Alternatively, you can use the get music video details  
                    endpoint to poll task status  
                  example: https://api.example.com/callback  
                author:  
                  type: string  
                  maxLength: 50  
                  description: \>-  
                    The artist or creator name to display on the video.  

                    \- Optional.  

                    \- Will be shown prominently in the video, typically at the  
                    beginning.  

                    \- Maximum 50 characters.  
                  example: Suno Artist  
                domainName:  
                  type: string  
                  maxLength: 50  
                  description: \>-  
                    The website or brand to display as watermark.  

                    \- Optional.  

                    \- Will appear as a subtle watermark at the bottom of the  
                    video.  

                    \- Maximum 50 characters.  
                  example: music.example.com  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- type: object  
                    properties:  
                      code:  
                        type: integer  
                        enum:  
                          \- 200  
                          \- 400  
                          \- 401  
                          \- 404  
                          \- 405  
                          \- 409  
                          \- 413  
                          \- 429  
                          \- 430  
                          \- 455  
                          \- 500  
                        description: \>-  
                          \# Status Codes

                          \- ✅ 200 \- Request successful

                          \- ⚠️ 400 \- Invalid parameters

                          \- ⚠️ 401 \- Unauthorized access

                          \- ⚠️ 404 \- Invalid request method or path

                          \- ⚠️ 405 \- Rate limit exceeded

                          \- ⚠️ 409 \- Conflict \- Mp4 record already exists

                          \- ⚠️ 413 \- Theme or prompt too long

                          \- ⚠️ 429 \- Insufficient credits

                          \- ⚠️ 430 \- Your call frequency is too high. Please try  
                          again later. 

                          \- ⚠️ 455 \- System maintenance

                          \- ❌ 500 \- Server error  
                      msg:  
                        type: string  
                        description: Error message when code \!= 200  
                        example: success  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID for tracking task status  
                            example: taskId\_774b9aa0422f  
        '500':  
          $ref: '\#/components/responses/Error'  
      callbacks:  
        mp4Generated:  
          '{$request.body\#/callBackUrl}':  
            post:  
              description: \>-  
                System will call this callback when MP4 video generation is  
                complete.

                \#\#\# Callback Example

                \`\`\`json

                {  
                  "code": 200,  
                  "msg": "MP4 generated successfully.",  
                  "data": {  
                    "task\_id": "taskId\_774b9aa0422f",  
                    "video\_url": "https://example.com/videos/video\_847715e66259.mp4"  
                  }  
                }

                \`\`\`  
              requestBody:  
                content:  
                  application/json:  
                    schema:  
                      type: object  
                      properties:  
                        code:  
                          type: integer  
                          description: Status code  
                          example: 200  
                        msg:  
                          type: string  
                          description: Response message  
                          example: MP4 generated successfully.  
                        data:  
                          type: object  
                          properties:  
                            task\_id:  
                              type: string  
                              description: Task ID  
                            video\_url:  
                              type: string  
                              description: Generated MP4 video URL  
              responses:  
                '200':  
                  description: Callback received successfully  
components:  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`  
\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Get Music Video Details

\> Retrieve detailed information about a music video generation task, including status and download link.

\#\#\# Status Descriptions

\* PENDING: Task is waiting to be processed  
\* SUCCESS: Video generation completed successfully  
\* CREATE\\\_TASK\\\_FAILED: Failed to create the video task  
\* GENERATE\\\_MP4\\\_FAILED: MP4 generation failed  
\* CALLBACK\\\_EXCEPTION: Callback exception

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json get /api/v1/mp4/record-info  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/mp4/record-info:  
    get:  
      summary: Get Music Video Details  
      operationId: get-music-video-details  
      parameters:  
        \- in: query  
          name: taskId  
          description: \>-  
            The task ID returned from the Create Music Video endpoint. Used to  
            retrieve detailed information about the video generation task,  
            including processing status and download URL.  
          required: true  
          example: 988e\*\*\*\*c8d3  
          schema:  
            type: string  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- $ref: '\#/components/schemas/ApiResponse'  
                  \- type: object  
                    properties:  
                      data:  
                        type: object  
                        properties:  
                          taskId:  
                            type: string  
                            description: Task ID  
                          musicId:  
                            type: string  
                            description: \>-  
                              The ID of the source music track that was  
                              converted to video  
                          musicIndex:  
                            type: integer  
                            description: Music index, 0 or 1  
                            example: 0  
                          callbackUrl:  
                            type: string  
                            description: \>-  
                              The callback URL that was provided in the video  
                              generation request  
                          completeTime:  
                            type: string  
                            description: \>-  
                              The timestamp when the video generation was  
                              completed  
                            format: date-time  
                          response:  
                            type: object  
                            properties:  
                              videoUrl:  
                                type: string  
                                description: The URL to download the generated MP4 video  
                          successFlag:  
                            type: string  
                            description: The current status of the video generation task  
                            enum:  
                              \- PENDING  
                              \- SUCCESS  
                              \- CREATE\_TASK\_FAILED  
                              \- GENERATE\_MP4\_FAILED  
                              \- CALLBACK\_EXCEPTION  
                          createTime:  
                            type: string  
                            description: Creation time  
                            format: date-time  
                          errorCode:  
                            type: number  
                            description: Error code, valid when task fails  
                          errorMessage:  
                            type: string  
                            description: Error message, valid when task fails  
              example:  
                code: 200  
                msg: success  
                data:  
                  taskId: 988e\*\*\*\*c8d3  
                  musicId: 376c687e-d439-42c1-b1e4-bcb43b095ec2  
                  musicIndex: 0  
                  callbackUrl: https://api.example.com/callback  
                  completeTime: '2025-01-01 00:10:00'  
                  response:  
                    videoUrl: https://example.com/videos/video\_847715e66259.mp4  
                  successFlag: SUCCESS  
                  createTime: '2025-01-01 00:00:00'  
                  errorCode: null  
                  errorMessage: null  
        '500':  
          $ref: '\#/components/responses/Error'  
components:  
  schemas:  
    ApiResponse:  
      type: object  
      properties:  
        code:  
          type: integer  
          description: |-  
            \# Status Codes

            \- ✅ 200 \- Request successful  
            \- ⚠️ 400 \- Invalid parameters  
            \- ⚠️ 401 \- Unauthorized access  
            \- ⚠️ 404 \- Invalid request method or path  
            \- ⚠️ 405 \- Rate limit exceeded  
            \- ⚠️ 413 \- Theme or prompt too long  
            \- ⚠️ 429 \- Insufficient credits  
            \- ⚠️ 430 \- Your call frequency is too high. Please try again later.   
            \- ⚠️ 455 \- System maintenance  
            \- ❌ 500 \- Server error  
          example: 200  
          enum:  
            \- 200  
            \- 400  
            \- 401  
            \- 404  
            \- 405  
            \- 413  
            \- 429  
            \- 430  
            \- 455  
            \- 500  
        msg:  
          type: string  
          description: Error message when code \!= 200  
          example: success  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`  
\> \#\# Documentation Index  
\> Fetch the complete documentation index at: https://docs.sunoapi.org/llms.txt  
\> Use this file to discover all available pages before exploring further.

\# Get Remaining Credits

\> Retrieve the current balance of available credits for your account.

\#\#\# Usage Guide

\* Credits are consumed when generating music, lyrics, or using other processing features.  
\* This endpoint allows you to check your current credit balance before initiating tasks.  
\* Returns a single integer value representing your available credits.  
\* No parameters required; authentication via API key is sufficient.

\#\#\# Developer Notes

1\. Monitor your credit balance regularly to avoid service interruptions.  
2\. If credits are insufficient, generation tasks will fail with error code 429\.  
3\. Consider integrating this check before starting expensive generation operations.  
4\. This endpoint is lightweight and can be called frequently as needed.

\#\# OpenAPI

\`\`\`\`yaml suno-api/suno-api.json get /api/v1/generate/credit  
openapi: 3.0.0  
info:  
  title: intro  
  description: API documentation for audio generation services  
  version: 1.0.0  
  contact:  
    name: Technical Support  
    email: support@sunoapi.org  
servers:  
  \- url: https://api.sunoapi.org  
    description: API Server  
security:  
  \- BearerAuth: \[\]  
tags:  
  \- name: Music Generation  
    description: Endpoints for creating and managing music generation tasks  
  \- name: Lyrics Generation  
    description: Endpoints for lyrics generation and management  
  \- name: WAV Conversion  
    description: Endpoints for converting music to WAV format  
  \- name: Vocal Removal  
    description: Endpoints for vocal removal from music tracks  
  \- name: Music Video Generation  
    description: Endpoints for generating MP4 videos from music tracks  
  \- name: Account Management  
    description: Endpoints for account and credits management  
paths:  
  /api/v1/generate/credit:  
    get:  
      summary: Get Remaining Credits  
      operationId: get-remaining-credits  
      responses:  
        '200':  
          description: Request successful  
          content:  
            application/json:  
              schema:  
                allOf:  
                  \- $ref: '\#/components/schemas/ApiResponse'  
                  \- type: object  
                    properties:  
                      data:  
                        type: integer  
                        description: \>-  
                          The number of credits currently available in your  
                          account.  

                          \- Each API operation consumes a specific number of  
                          credits depending on the feature.  

                          \- Additional credits can be purchased from your  
                          account dashboard.  
                        example: 100  
              example:  
                code: 200  
                msg: success  
                data: 100  
        '500':  
          $ref: '\#/components/responses/Error'  
components:  
  schemas:  
    ApiResponse:  
      type: object  
      properties:  
        code:  
          type: integer  
          description: |-  
            \# Status Codes

            \- ✅ 200 \- Request successful  
            \- ⚠️ 400 \- Invalid parameters  
            \- ⚠️ 401 \- Unauthorized access  
            \- ⚠️ 404 \- Invalid request method or path  
            \- ⚠️ 405 \- Rate limit exceeded  
            \- ⚠️ 413 \- Theme or prompt too long  
            \- ⚠️ 429 \- Insufficient credits  
            \- ⚠️ 430 \- Your call frequency is too high. Please try again later.   
            \- ⚠️ 455 \- System maintenance  
            \- ❌ 500 \- Server error  
          example: 200  
          enum:  
            \- 200  
            \- 400  
            \- 401  
            \- 404  
            \- 405  
            \- 413  
            \- 429  
            \- 430  
            \- 455  
            \- 500  
        msg:  
          type: string  
          description: Error message when code \!= 200  
          example: success  
  responses:  
    Error:  
      description: Server error  
  securitySchemes:  
    BearerAuth:  
      type: http  
      scheme: bearer  
      bearerFormat: API Key  
      description: \>-  
        \# 🔑 API Authentication

        All endpoints require authentication using Bearer Token.

        \#\# Get API Key

        1\. Visit the \[API Key Management Page\](https://sunoapi.org/api-key) to  
        obtain your API Key

        \#\# Usage

        Add to request headers:

        \`\`\`

        Authorization: Bearer YOUR\_API\_KEY

        \`\`\`

        \> \*\*⚠️ Note:\*\*

        \> \- Keep your API Key secure and do not share it with others

        \> \- If you suspect your API Key has been compromised, reset it  
        immediately from the management page

\`\`\`\`  
