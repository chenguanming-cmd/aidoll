import os


def remove_suffix_from_pngs(target_directories, suffix_to_remove="_nobg"):
    """
    遍历指定的目录列表，并移除其中PNG文件名末尾的特定后缀。

    Args:
        target_directories (list): 包含多个文件夹绝对路径的列表。
        suffix_to_remove (str): 需要从文件名中移除的后缀，默认为 "_nobg"。
    """
    print("--- 开始批量重命名任务 ---")
    total_renamed_count = 0

    # 遍历列表中的每一个文件夹路径
    for directory in target_directories:
        print(f"\n正在处理目录: {directory}")

        # 检查目录是否存在，如果不存在则跳过
        if not os.path.isdir(directory):
            print(f"  -> ⚠️ 警告：目录不存在，已跳过。")
            continue

        renamed_in_dir_count = 0
        # 遍历目录下的所有文件和文件夹
        for filename in os.listdir(directory):
            # 构造完整的文件路径
            old_filepath = os.path.join(directory, filename)

            # 检查是否是文件，并且文件名是否以指定的后缀和.png结尾
            if os.path.isfile(old_filepath) and filename.endswith(f"{suffix_to_remove}.png"):

                # 创建新的文件名（移除后缀）
                new_filename = filename.replace(f"{suffix_to_remove}.png", ".png")
                new_filepath = os.path.join(directory, new_filename)

                try:
                    # 执行重命名操作
                    os.rename(old_filepath, new_filepath)
                    print(f"  -> ✅ 已重命名: '{filename}' -> '{new_filename}'")
                    renamed_in_dir_count += 1
                except OSError as e:
                    print(f"  -> ❌ 错误：重命名 '{filename}' 时出错: {e}")

        if renamed_in_dir_count == 0:
            print("  -> 未找到需要修改的文件。")

        total_renamed_count += renamed_in_dir_count

    print("\n--- 任务执行完毕 ---")
    print(f"总共成功重命名了 {total_renamed_count} 个文件。")


# --- 主程序入口 ---
if __name__ == "__main__":
    # --- 配置区域 ---
    # 将您需要处理的所有文件夹路径放入这个列表中
    # 使用 'r' 前缀可以避免Windows路径中反斜杠的转义问题
    folders_to_process = [
        r"D:\00.前端代码\Aidoll20250811\static\PMV\P02\R05",
        r"D:\00.前端代码\Aidoll20250811\static\PMV\P02\R02",
        r"D:\00.前端代码\Aidoll20250811\static\PMV\P02\R03",
        r"D:\00.前端代码\Aidoll20250811\static\PMV\P02\R04"
    ]
    # --- 配置结束 ---

    # 调用主函数执行任务
    remove_suffix_from_pngs(folders_to_process)

