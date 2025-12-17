from PIL import Image
import os

def crop_assets_fixed():
    img_path = "/Users/Arastu/.gemini/antigravity/brain/c6f7f949-f08d-494c-8055-c61bbe55ec7d/uploaded_image_1764319890489.png"
    img = Image.open(img_path)
    width, height = img.size
    
    # Based on previous detection:
    # First card starts at y=105
    # Card height is approx 119
    # Gap is approx 12
    
    start_y = 105
    card_h = 119
    gap = 12
    
    rows = [
        "create_character",
        "create_story",
        "create_group_chat",
        "split_1", # AI Art / Post
        "split_2", # Lorebook / Comic
        "create_scenario"
    ]
    
    output_dir = "assets"
    os.makedirs(output_dir, exist_ok=True)
    
    current_y = start_y
    
    for name in rows:
        # Crop row
        y1 = current_y
        y2 = current_y + card_h
        
        # Clamp to image height
        if y2 > height:
            y2 = height
            
        row_img = img.crop((0, y1, width, y2))
        
        if "split" in name:
            # Split horizontally
            # Gap between left and right is likely same as vertical gap?
            # Or just split in half. The screenshot shows a gap.
            # Let's assume a 12px gap in the middle.
            mid = width // 2
            half_gap = gap // 2
            
            left_img = row_img.crop((0, 0, mid - half_gap, card_h))
            right_img = row_img.crop((mid + half_gap, 0, width, card_h))
            
            if name == "split_1":
                left_img.save(f"{output_dir}/create_ai_art.png")
                right_img.save(f"{output_dir}/create_post.png")
            else:
                left_img.save(f"{output_dir}/create_lorebook.png")
                right_img.save(f"{output_dir}/create_comic.png")
        else:
            row_img.save(f"{output_dir}/{name}.png")
            
        current_y += (card_h + gap)
        
    print("Fixed grid cropping complete.")

if __name__ == "__main__":
    crop_assets_fixed()
