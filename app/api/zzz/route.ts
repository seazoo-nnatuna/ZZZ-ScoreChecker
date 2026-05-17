import { NextResponse } from 'next/server';

export async function GET(request: Request) 
{
  // URLからUIDを取得 (例: /api/zzz?uid=12345678)
  const { searchParams } = new URL(request.url);
  const uid = searchParams.get('uid');

  if (!uid) {
    return NextResponse.json({ error: 'UIDを入力してください' }, { status: 400 });
  }

  try
  {
    // Enka.networkのAPIを叩く
    // 注意: zzzのエンドポイントは提供状況により変わる可能性があるため、公式等の情報を要確認
    const response = await fetch(`https://enka.network/api/zzz/uid/${uid}`,
    {
      headers:
      {
        'User-Agent': 'ZZZ-Score-Checker/1.0', // 自分のアプリ名を名乗るのがマナーです
      },
      next: { revalidate: 60 } // 60秒間は結果をキャッシュする（負荷軽減）
    });

    if (!response.ok) {
      throw new Error('キャラクター情報が見つかりませんでした。ゲーム内の「展示」を確認してください。');
    }

    const data = await response.json();
    
    // 取得したデータをそのままフロントエンドに返す
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

