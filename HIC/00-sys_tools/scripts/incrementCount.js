function incrementCount(folderPath) {
    // Calls Templater API for use in script
	const tp = app.plugins.plugins["templater-obsidian"].templater.current_functions_object

    // Setup fallback if no other files in folder

    let count = 1;

    // Get all files in current folder that aren't this file

    const folderPathObject = tp.app.vault.getFolderByPath(folderPath);
console.log("incrementCount - folderPathObject is", folderPathObject);
    try {
        const filesInFolder = folderPathObject.children;
        console.log(`incrementCount - Files in folder: ${filesInFolder.length}`);
        count = filesInFolder.length;
        for (const file of filesInFolder) {
            if (file.name.contains(".base")) {
                count--;
                console.log(`incrementCount - Found a .base file, decrementing count to ${count}`);
            }
            if (file.name.contains("Untitled")) {
                count--;
                console.log(`incrementCount - Found an Untitled file, decrementing count to ${count}`);
            }
        }

    console.log(`incrementCount - returning incremented count: ${count}`);
} catch (error) {
        console.log(`incrementCount - Error getting files in folder: could be because folder is empty or doesn't exist yet.`);
};
    return count;

};

module.exports = incrementCount;