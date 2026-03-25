import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// 验证token并获取用户ID
function getUserIdFromToken(token: string): string | null {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [userId] = decoded.split(':');
    return userId || null;
  } catch {
    return null;
  }
}

// GET: 获取用户的所有存档
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
      );
    }

    const userId = getUserIdFromToken(token);
    if (!userId) {
      return NextResponse.json(
        { error: '无效的token' },
        { status: 401 }
      );
    }

    const client = getSupabaseClient();

    const { data: saves, error } = await client
      .from('saves')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('获取存档失败:', error);
      return NextResponse.json(
        { error: '获取存档失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      saves: saves || [],
    });
  } catch (error) {
    console.error('获取存档错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

// POST: 创建新存档
export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
      );
    }

    const userId = getUserIdFromToken(token);
    if (!userId) {
      return NextResponse.json(
        { error: '无效的token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { slotName, currentNodeId, playerStats, environmentVars, history, background } = body;

    // 验证必要字段
    if (!slotName || !currentNodeId || !playerStats || !environmentVars || !history || !background) {
      return NextResponse.json(
        { error: '存档数据不完整' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();

    const { data: save, error } = await client
      .from('saves')
      .insert({
        user_id: userId,
        slot_name: slotName,
        current_node_id: currentNodeId,
        player_stats: playerStats,
        environment_vars: environmentVars,
        history: history,
        background: background,
      })
      .select()
      .single();

    if (error || !save) {
      console.error('创建存档失败:', error);
      return NextResponse.json(
        { error: '创建存档失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      save,
    });
  } catch (error) {
    console.error('创建存档错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

// PUT: 更新存档
export async function PUT(request: NextRequest) {
  try {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
      );
    }

    const userId = getUserIdFromToken(token);
    if (!userId) {
      return NextResponse.json(
        { error: '无效的token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { saveId, currentNodeId, playerStats, environmentVars, history } = body;

    if (!saveId) {
      return NextResponse.json(
        { error: '存档ID不能为空' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();

    // 验证存档属于当前用户
    const { data: existingSave } = await client
      .from('saves')
      .select('user_id')
      .eq('id', saveId)
      .single();

    if (!existingSave || existingSave.user_id !== userId) {
      return NextResponse.json(
        { error: '存档不存在或无权限' },
        { status: 403 }
      );
    }

    const { data: save, error } = await client
      .from('saves')
      .update({
        current_node_id: currentNodeId,
        player_stats: playerStats,
        environment_vars: environmentVars,
        history: history,
        updated_at: new Date().toISOString(),
      })
      .eq('id', saveId)
      .select()
      .single();

    if (error || !save) {
      console.error('更新存档失败:', error);
      return NextResponse.json(
        { error: '更新存档失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      save,
    });
  } catch (error) {
    console.error('更新存档错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

// DELETE: 删除存档
export async function DELETE(request: NextRequest) {
  try {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { error: '未登录' },
        { status: 401 }
      );
    }

    const userId = getUserIdFromToken(token);
    if (!userId) {
      return NextResponse.json(
        { error: '无效的token' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const saveId = searchParams.get('saveId');

    if (!saveId) {
      return NextResponse.json(
        { error: '存档ID不能为空' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();

    // 验证存档属于当前用户
    const { data: existingSave } = await client
      .from('saves')
      .select('user_id')
      .eq('id', saveId)
      .single();

    if (!existingSave || existingSave.user_id !== userId) {
      return NextResponse.json(
        { error: '存档不存在或无权限' },
        { status: 403 }
      );
    }

    const { error } = await client
      .from('saves')
      .delete()
      .eq('id', saveId);

    if (error) {
      console.error('删除存档失败:', error);
      return NextResponse.json(
        { error: '删除存档失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error('删除存档错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}
