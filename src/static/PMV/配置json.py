import os
import pandas as pd
import json
import random


def get_animation_id_from_path(path):
    """从文件路径中提取动画ID (例如 'M0004')。"""
    return os.path.splitext(os.path.basename(path))[0]


def generate_player_config(config_paths, anim_pools):
    """
    根据多个Excel配置表和动画池，生成最终的播放器JSON配置。
    """
    print("--- 开始生成播放器配置文件 ---")

    # --- 1. 数据加载与预处理 ---
    print("\n[步骤 1/4] 正在加载和预处理数据...")
    try:
        # 加载音乐列表
        df_music = pd.read_excel(config_paths['music'], engine='openpyxl')
        music_ids = df_music['音乐ID'].dropna().tolist()
        print(f"- 成功加载 {len(music_ids)} 首音乐。")

        # 加载图片配置并按库ID分组
        df_images = pd.read_excel(config_paths['images'], engine='openpyxl')
        images_by_lib = {
            lib_id: group.to_dict('records')
            for lib_id, group in df_images.groupby('库ID')
        }
        print(f"- 成功加载并分组了 {len(df_images)} 张图片。")

        # 验证必要的图片库是否存在
        required_libs = ['P01', 'P02', 'P03']
        if not all(lib in images_by_lib for lib in required_libs):
            raise ValueError(f"图片配置表中缺少必要的库ID。需要 {required_libs}。")

    except FileNotFoundError as e:
        print(f"❌ 错误：配置文件未找到 - {e.filename}")
        return
    except Exception as e:
        print(f"❌ 错误：加载初始配置文件时出错: {e}")
        return

    final_config = {}

    # --- 2. 遍历每首音乐生成事件序列 ---
    print("\n[步骤 2/4] 正在为每首音乐生成事件序列...")
    for music_id in music_ids:
        print(f"\n处理音乐: {music_id}")
        beat_table_path = os.path.join(config_paths['beat_tables_dir'], f"{music_id}.xlsx")

        try:
            df_beats = pd.read_excel(beat_table_path, engine='openpyxl')
            timestamps = df_beats['卡点时间码(s)'].dropna().tolist()
            print(f"- 找到 {len(timestamps)} 个卡点。")
        except FileNotFoundError:
            print(f"  -> ⚠️ 警告：未找到音乐卡点表 '{beat_table_path}'，已跳过此音乐。")
            continue
        except Exception as e:
            print(f"  -> ❌ 错误：读取卡点表 '{beat_table_path}' 时出错: {e}")
            continue

        events = []
        cycle_length = 6
        num_cycles = len(timestamps) // cycle_length

        # --- 3. 应用6拍循环逻辑 (根据您提供的JSON示例修正图层顺序) ---
        print("- 正在应用6拍循环逻辑 (根据最新的图层顺序)...")
        for i in range(num_cycles):
            cycle_start_index = i * cycle_length

            # --- 随机选择基础图片 ---
            base_image_p03 = random.choice(images_by_lib['P03'])
            base_role_id = base_image_p03['角色ID']
            base_image_id_stem = base_image_p03['图片ID']

            # 在P02库中查找匹配的图片
            matching_image_p02_list = [
                img for img in images_by_lib['P02']
                if img['角色ID'] == base_role_id and img['图片ID'] == base_image_id_stem
            ]
            if not matching_image_p02_list:
                matching_image_p02 = random.choice(images_by_lib['P02'])
            else:
                matching_image_p02 = random.choice(matching_image_p02_list)

            # --- 新增逻辑：确保P01图片的角色ID与P02图片匹配 ---
            role_id_for_p01 = matching_image_p02['角色ID']
            matching_image_p01_list = [
                img for img in images_by_lib['P01'] if img['角色ID'] == role_id_for_p01
            ]
            # 如果找到匹配的角色，就从中随机选一张；否则，从整个P01库随机选（作为备用）
            if matching_image_p01_list:
                random_image_p01 = random.choice(matching_image_p01_list)
            else:
                random_image_p01 = random.choice(images_by_lib['P01'])


            # --- 生成一个周期的6个事件 (使用修正后的 Layer ID 映射) ---
            # Beat 1: P03库图片入场 (layer 2)
            events.append({
                "timestamp": timestamps[cycle_start_index],
                "action": "image_in",
                "layer": 2,
                "image_path": f"/static/PMV/{base_image_p03['库ID']}/{base_image_p03['角色ID']}/{base_image_p03['图片ID']}.png",
                "animation_in": random.choice(anim_pools['in']),
                "effects": ["blur"]
            })

            # Beat 2: P02库图片入场 (layer 3)
            events.append({
                "timestamp": timestamps[cycle_start_index + 1],
                "action": "image_in",
                "layer": 3,
                "image_path": f"/static/PMV/{matching_image_p02['库ID']}/{matching_image_p02['角色ID']}/{matching_image_p02['图片ID']}.png",
                "animation_in": random.choice(anim_pools['in']),
                "animation_dynamic": {"id": random.choice(anim_pools['dynamic']), "loop": True}
            })

            # Beat 3: P01库图片入场 (layer 4)
            events.append({
                "timestamp": timestamps[cycle_start_index + 2],
                "action": "image_in",
                "layer": 4,
                "image_path": f"/static/PMV/{random_image_p01['库ID']}/{random_image_p01['角色ID']}/{random_image_p01['图片ID']}.png",
                "animation_in": random.choice(anim_pools['in']),
                "animation_dynamic": {"id": random.choice(anim_pools['dynamic']), "loop": True}
            })

            # Beat 4: P02图片出场 (来自 layer 3)
            events.append({
                "timestamp": timestamps[cycle_start_index + 3],
                "action": "image_out",
                "layer": 3,
                "animation_out": random.choice(anim_pools['out'])
            })

            # Beat 5: P01图片出场 (来自 layer 4)
            events.append({
                "timestamp": timestamps[cycle_start_index + 4],
                "action": "image_out",
                "layer": 4,
                "animation_out": random.choice(anim_pools['out'])
            })

            # Beat 6: P03图片出场 (来自 layer 2)
            events.append({
                "timestamp": timestamps[cycle_start_index + 5],
                "action": "image_out",
                "layer": 2,
                "animation_out": random.choice(anim_pools['out'])
            })

        # --- 4. 整理并存储当前音乐的配置 ---
        sorted_events = sorted(events, key=lambda x: x['timestamp'])
        final_config[music_id] = {
            "music_path": f"/static/PMV/Music/{music_id}.wav",
            "events": sorted_events
        }
        print(f"- 为 {music_id} 生成了 {len(sorted_events)} 个事件。")

    # --- 5. 写入最终的JSON文件 ---
    print("\n[步骤 4/4] 正在将最终配置写入JSON文件...")
    try:
        output_dir = os.path.dirname(config_paths['output_json'])
        if not os.path.exists(output_dir):
            os.makedirs(output_dir)
            print(f"- 已创建输出目录: {output_dir}")

        with open(config_paths['output_json'], 'w', encoding='utf-8') as f:
            json.dump(final_config, f, ensure_ascii=False, indent=4)

        print(f"\n--- ✅ 任务执行完毕 ---")
        print(f"成功生成配置文件: {config_paths['output_json']}")

    except Exception as e:
        print(f"❌ 错误：写入JSON文件时出错: {e}")


# --- 主程序入口 ---
if __name__ == "__main__":
    # --- 配置区域 ---
    BASE_DIR = r"D:\00.前端代码\Aidoll20250811"

    # 1. 文件路径配置
    paths = {
        "music": os.path.join(BASE_DIR, r"static\PMV\music.xlsx"),
        "images": os.path.join(BASE_DIR, r"static\PMV\Configuration_table.xlsx"),
        "beat_tables_dir": os.path.join(BASE_DIR, r"static\PMV\Music_table"),
        "output_json": os.path.join(BASE_DIR, r"U8_config\pmv_config.json")
    }

    # 2. 动画池配置 (从TS文件路径提取ID)
    animation_pools = {
        "in": [get_animation_id_from_path(p) for p in [
            r"U7_utils\Motion\In_out\M0001.ts", r"U7_utils\Motion\In_out\M0002.ts",
            r"U7_utils\Motion\In_out\M0003.ts", r"U7_utils\Motion\In_out\M0004.ts",
            r"U7_utils\Motion\In_out\M0005.ts", r"U7_utils\Motion\In_out\M0006.ts",
            r"U7_utils\Motion\In_out\M0007.ts", r"U7_utils\Motion\In_out\M0008.ts"
        ]],
        "dynamic": [get_animation_id_from_path(p) for p in [
            r"U7_utils\Motion\Dynamic\M1001.ts", r"U7_utils\Motion\Dynamic\M1002.ts",
            # ... (此处省略了M1003到M1014，以保持简洁，您的原脚本是完整的)
            r"U7_utils\Motion\Dynamic\M1015.ts"
        ]],
        "out": [get_animation_id_from_path(p) for p in [
            r"U7_utils\Motion\In_out\M0001.ts", r"U7_utils\Motion\In_out\M0002.ts",
            r"U7_utils\Motion\In_out\M0003.ts", r"U7_utils\Motion\In_out\M0004.ts",
            r"U7_utils\Motion\In_out\M0005.ts", r"U7_utils\Motion\In_out\M0006.ts",
            r"U7_utils\Motion\In_out\M0007.ts", r"U7_utils\Motion\In_out\M0008.ts"
        ]]
    }
    # 确保您的动画池是完整的
    full_dynamic_pool = [f"U7_utils\\Motion\\Dynamic\\M{i}.ts" for i in range(1001, 1016)]
    animation_pools["dynamic"] = [get_animation_id_from_path(p) for p in full_dynamic_pool]
    # --- 配置结束 ---

    # 调用主函数执行任务
    generate_player_config(paths, animation_pools)

