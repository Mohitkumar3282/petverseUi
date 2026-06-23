import os

root_dir = r"c:\Users\SYSTEMS\Documents\GitHub\petverseUi\frontend\users\PetVerse"

count = 0
for root, dirs, files in os.walk(root_dir):
    for name in files:
        if name.endswith('.jsx'):
            file_path = os.path.join(root, name)
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Replace the incorrect depth paths
            new_content = content.replace('../../../../shared/components/', '../../../shared/components/')
            
            if new_content != content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Fixed imports in: {os.path.relpath(file_path, root_dir)}")
                count += 1

print(f"Finished fixing imports in {count} files.")
