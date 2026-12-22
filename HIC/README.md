---
fileType: README
---
# Warning
> [!error] ☠️ Use vault at own risk! 
> This is a volunteer-developed tool - if something breaks, you have two options:
> 1. Troubleshoot and fix the issue yourself, using knowledge from the [Obsidian Community Developer Documentation](https://docs.obsidian.md/), [Templater](https://silentvoid13.github.io/Templater/introduction.html), or the [QuickAdd API](https://quickadd.obsidian.guide/docs/QuickAddAPI/).
> 2. Start fresh > set up a new vault > in small batches, import the files you captured from the broken vault > test to make sure everything continues to work. 

# Quick Set Up Guide
> [!important] 
> 1. Download and install [Github Desktop](https://github.com/apps/desktop).
> 2. Navigate to [HIC template repository](https://github.com/gayleno/HIC).
> 3. Click on "Use this template" > Create a new repository.
>    
> ![[screenshot-Github-Use_this_Template.png]]
> 
> 	1. Start with a template: gayleno/HIC
> 	2. Include all branches: On
> 	3. Owner: yourself
> 	4. Repository name: HIC
> 	5. Choose visibility: Private
> 	6. Choose hash algorithm: SHA-256
> 	7. Create repository
> 	   
> ![[screenshot-Github_Use_this_Template-Create_a_new_repository.png]]
> 
> 4. Navigate to your newly created HIC repository, on your Github profile.
> 5. Click on "Code" > Open with GitHub Desktop.
>    
> ![[screenshot-Github_Code-Open_with_Github_desktop.png]]
> 
> 6. GitHub Desktop opens automatically with "Clone a repository" prompt
>    
> ![[screenshot-Github_Desktop-clone_a_repository.png]]
> 
> 	1. Repository URL is the URL of your HIC repository.
> 	2. Local path should point to a folder called HIC in a cloud drive, so contents are backed up automatically.
>>[!caution] This creates a Git repository on your computer named HIC, containing .git files, a LICENSE file, a README file, and another folder named HIC. The internal HIC folder will become the vault - not the top level Git repository folder.
>>
>>![[screenshot-File_Explorer-HIC_file_Structure.png]]
>
>
> 7. Open Obsidian > select "Open Folder as Vault" > select internal HIC folder from within Git Repository HIC folder.
>    
> ![[screenshot-Obsidian_Vault_Manager-Open_folder_as_vault.png]]
> 
> 8. Open Obsidian Settings > Community Plugins > Exit Restricted Mode
> 9. Click on "Browse"
> 10. Select "Templater" > Install > Enable
> 11. Select "Git" > Install > Enable
> 12. Select "QuickAdd" > Install > Enable
> 13. Select "Folder Notes" > Install > Enable
> 14. Select "K-Plex" > Install > Enable
> 15. Select "Excalidraw" > Install > Enable
> 16. Place cursor into README file to set active window
> 17. Press "Ctrl" + "P" to open Command Palette > Toggle between Excalidraw and Markdown
> 18. Reopen Obsidian Settings if window was closed
> 19. Modify Templater settings according to screenshots in README Excalidraw
> 20. Modify Excalidraw settings according to screenshots in README Excalidraw
> 21. Set up a fork in Github desktop, to keep the information you personally capture.
