import os
import pandas as pd


def process_image_paths(source_excel_path, output_excel_path):
    """
    读取源Excel文件中的图片路径，解析并整理后写入到目标Excel文件。

    Args:
        source_excel_path (str): 包含图片路径的源Excel文件路径。
        output_excel_path (str): 将要写入数据的目标Excel文件路径。
    """
    print("--- 开始处理Excel文件 ---")

    # 步骤 1: 检查源文件是否存在
    if not os.path.exists(source_excel_path):
        print(f"❌ 错误：源文件未找到 '{source_excel_path}'")
        return

    try:
        # 步骤 2: 读取源Excel文件的第一列
        print(f"正在读取源文件: {source_excel_path}")
        # 使用 openpyxl 引擎来更好地支持 .xlsx 格式
        df_source = pd.read_excel(source_excel_path, header=None, engine='openpyxl')
        # 获取第一列的数据，并移除所有空值
        image_paths = df_source[0].dropna().tolist()

        if not image_paths:
            print("⚠️ 警告：在源文件中没有找到任何路径数据。")
            return

        print(f"成功读取 {len(image_paths)} 条路径。")

        # 步骤 3: 解析路径并存储结果
        processed_data = []
        for path in image_paths:
            if not isinstance(path, str) or not path.strip():
                continue

            try:
                # 为了跨平台兼容，将路径中的'/'替换为当前系统的分隔符
               sanitized_path = path.strip().replace('\\', '/')

                # 提取图片ID（文件名，不含扩展名）
                filename = os.path.basename(sanitized_path)
                image_id = os.path.splitext(filename)[0]

                # 提取目录路径并分割
                dir_path = os.path.dirname(sanitized_path)
                parts = dir_path.split(os.path.sep)

                # 提取库ID和角色ID（路径的最后两个部分）
                if len(parts) >= 2:
                    role_id = parts[-1]
                    lib_id = parts[-2]

                    processed_data.append({
                        '库ID': lib_id,
                        '角色ID': role_id,
                        '图片ID': image_id
                    })
                else:
                    print(f"  -> ⚠️ 警告：路径格式不正确，无法解析: '{path}'")

            except Exception as e:
                print(f"  -> ❌ 错误：处理路径 '{path}' 时发生错误: {e}")

        # 步骤 4: 将处理后的数据写入到新的Excel文件
        if not processed_data:
            print("⚠️ 警告：没有成功解析出任何数据，无法生成目标文件。")
            return

        print(f"\n正在将 {len(processed_data)} 条解析后的数据写入目标文件: {output_excel_path}")
        df_output = pd.DataFrame(processed_data)

        # 使用 index=False 避免将DataFrame的索引写入Excel
        df_output.to_excel(output_excel_path, index=False, engine='openpyxl')

        print("\n--- ✅ 任务执行完毕 ---")
        print(f"成功生成配置文件: {output_excel_path}")

    except Exception as e:
        print(f"\n--- ❌ 处理过程中发生严重错误 ---")
        print(f"错误详情: {e}")
        print("请确保您已安装 'pandas' 和 'openpyxl' 库 (pip install pandas openpyxl)。")


# --- 主程序入口 ---
if __name__ == "__main__":
    # --- 配置区域 ---
    # 源文件：包含图片完整路径的Excel文件
    source_file = r"D:\00.前端代码\Aidoll20250811\static\PMV\路径.xlsx"

    # 目标文件：将要生成的配置表
    output_file = r"D:\00.前端代码\Aidoll20250811\static\PMV\Configuration_table.xlsx"
    # --- 配置结束 ---

    # 调用主函数执行任务
    process_image_paths(source_file, output_file)