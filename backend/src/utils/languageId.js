const getId = (lang)=>{
  const language = {
    "cpp":105,
    "java":91,
    "javascript":102,
    "python":113
  }

  return language[lang.toLowerCase()]
}

export {getId}