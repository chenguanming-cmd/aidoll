import os


def rename_files_in_directory(directory_path):
    """
    批量重命名指定目录下的文件，将文件名中的 'R02' 替换为 'R03'。

    Args:
        directory_path (str): 目标文件夹的完整路径。
    """
    print(f"正在处理目录: {directory_path}")

    # 检查目录是否存在
    if not os.path.isdir(directory_path):
        print(f"错误: 目录 '{directory_path}' 不存在。")
        return

    try:
        # 获取目录下所有文件名
        files = os.listdir(directory_path)
        renamed_count = 0

        # 遍历所有文件
        for filename in files:
            # 检查文件名是否符合 'R02_ES*.mp3' 的格式
            if filename.startswith("R02_ES") and filename.endswith(".mp3"):
                # 构建旧文件和新文件的完整路径
                old_filepath = os.path.join(directory_path, filename)
                new_filename = filename.replace("R02", "R05", 1)  # 只替换第一个匹配项
                new_filepath = os.path.join(directory_path, new_filename)

                # 执行重命名操作
                os.rename(old_filepath, new_filepath)
                print(f"已重命名: '{filename}' -> '{new_filename}'")
                renamed_count += 1

        if renamed_count == 0:
            print("没有找到符合条件的文件进行重命名。")
        else:
            print(f"\n操作完成！总共重命名了 {renamed_count} 个文件。")

    except Exception as e:
        print(f"处理过程中发生错误: {e}")


if __name__ == "__main__":
    # --- 请在这里设置你的目标文件夹路径 ---
    target_directory = r"D:\00.前端代码\Aidoll20250710\static\A07_Emoji_sounds\R05"

    # 执行重命名函数
    rename_files_in_directory(target_directory)