import { NextResponse } from 'next/server';
import { writeFile, mkdir, access } from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json(
                { error: 'No file uploaded' },
                { status: 400 }
            );
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Создаем уникальное имя файла
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        const filename = `${uniqueSuffix}-${file.name}`;

        // Убедимся, что директория существует
        const uploadDir = path.join(process.cwd(), 'public', 'uploads');
        try {
            await mkdir(uploadDir, { recursive: true });
        } catch (error) {
            console.error('Error creating upload directory:', error);
            return NextResponse.json(
                { error: 'Failed to create upload directory' },
                { status: 500 }
            );
        }

        const filePath = path.join(uploadDir, filename);
        await writeFile(filePath, buffer);

        // Проверяем, что файл действительно создан
        try {
            await access(filePath);
        } catch (error) {
            console.error('Error verifying file creation:', error);
            return NextResponse.json(
                { error: 'File was not created successfully' },
                { status: 500 }
            );
        }

        // Возвращаем URL файла
        return NextResponse.json({
            url: `/uploads/${filename}`,
            name: file.name,
            size: file.size
        });
    } catch (error) {
        console.error('Error uploading file:', error);
        return NextResponse.json(
            { error: 'Failed to upload file' },
            { status: 500 }
        );
    }
}
