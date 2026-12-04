// Defaults may acquire new controls while a user-authored preset keeps its exact values.
export function mergeSettings(defaults,overrides) {
  const result=structuredClone(defaults);
  if(!overrides||typeof overrides!=='object')return result;
  Object.assign(result.controllers,overrides.controllers||{});
  for(const [name,child] of Object.entries(result.folders)) {
    if(overrides.folders?.[name])result.folders[name]=mergeSettings(child,overrides.folders[name]);
  }
  return result;
}

// Compatibility is limited to explicitly introduced controls; existing required
// values and numeric limits still pass through the editor's strict validation.
export function completeOptionalSettings(saved,defaults,groups=[]) {
  const result=structuredClone(saved);
  for(const {path,controllers} of groups) {
    let target=result,source=defaults;
    // thư mục mới (tệp lưu từ bản cũ chưa có) → chép nguyên thư mục mặc định
    for(const name of path){source=source?.folders?.[name];if(target?.folders&&!target.folders[name]&&source)target.folders[name]=structuredClone(source);target=target?.folders?.[name];}
    if(!target?.controllers||!source?.controllers)continue;
    for(const name of controllers)if(target.controllers[name]===undefined)target.controllers[name]=source.controllers[name];
  }
  return result;
}
