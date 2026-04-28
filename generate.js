const args = process.argv.slice(2);

function generateGradient(colors) {
    if(colors.length < 2) return "bg-blue-500";
    return `bg-gradient-to-r from-${colors[0]}-500 via-${colors[1]}-500 to-${colors[colors.length-1]}-500`;
}

console.log("[*] Generating Tailwind Gradient Class...");
console.log(`\nResult: ${generateGradient(["purple", "pink", "red"])}\n`);
