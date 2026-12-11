import os
import glob
for filepath in glob.glob('src/**/*.tsx', recursive=True):
    with open(filepath, 'r') as f:
        content = f.read()
    content = content.replace("\\'react\\'", "'react'")
    with open(filepath, 'w') as f:
        f.write(content)
