from fastapi import APIRouter
from datetime import datetime
import random

router = APIRouter()

@router.get("/model/status")
async def get_offline_model_status():
    return {
        "model": "Qwen2.5-Coder",
        "status": "running",
        "context_window": 2000000,
        "loaded_at": datetime.now().isoformat(),
        "capabilities": ["code_generation", "debugging", "refactoring"],
        "network_status": "offline",
        "data_storage": "local_only",
        "timestamp": datetime.now().isoformat()
    }

@router.post("/model/load")
async def load_offline_model(data: dict):
    model_name = data.get("model_name", "Qwen2.5-Coder")
    context_window = data.get("context_window", 2000000)
    
    return {
        "model": model_name,
        "status": "loading",
        "context_window": context_window,
        "progress": 75,
        "message": f"{model_name} 正在加载中...",
        "timestamp": datetime.now().isoformat()
    }

@router.post("/model/unload")
async def unload_offline_model(data: dict):
    model_name = data.get("model_name", "")
    
    return {
        "model": model_name,
        "status": "unloaded",
        "message": f"{model_name} 已卸载",
        "timestamp": datetime.now().isoformat()
    }

@router.post("/model/generate")
async def generate_code_offline(data: dict):
    requirement = data.get("requirement", "")
    
    code = f"""# {requirement}
# 离线模型生成代码

def main():
    print("离线代码生成功能")
    print(f"需求: {requirement}")
    result = [i * 2 for i in range(10)]
    print(f"结果: {result}")

if __name__ == "__main__":
    main()"""
    
    return {
        "requirement": requirement,
        "code": code,
        "model": "Qwen2.5-Coder",
        "offline": True,
        "timestamp": datetime.now().isoformat()
    }

@router.get("/voice/status")
async def get_voice_status():
    return {
        "stt_model": "local-stt-model",
        "tts_model": "local-tts-model",
        "status": "active",
        "wake_word": "SEQUENCE",
        "wake_word_enabled": True,
        "network_status": "offline",
        "data_storage": "local_only",
        "timestamp": datetime.now().isoformat()
    }

@router.post("/voice/recognize")
async def recognize_speech(data: dict):
    audio_data = data.get("audio_data", "")
    
    transcript = "这是离线语音识别的结果。系统支持实时录音和自动断句功能。"
    keywords = ["离线", "语音", "识别", "功能"]
    
    return {
        "transcript": transcript,
        "keywords": keywords,
        "model": "local-stt-model",
        "offline": True,
        "timestamp": datetime.now().isoformat()
    }

@router.post("/voice/synthesize")
async def synthesize_speech(data: dict):
    text = data.get("text", "")
    
    return {
        "text": text,
        "status": "completed",
        "model": "local-tts-model",
        "offline": True,
        "timestamp": datetime.now().isoformat()
    }

@router.post("/voice/wake-word")
async def set_wake_word(data: dict):
    wake_word = data.get("wake_word", "SEQUENCE")
    
    return {
        "wake_word": wake_word,
        "status": "updated",
        "message": f"唤醒词已设置为: {wake_word}",
        "timestamp": datetime.now().isoformat()
    }

@router.get("/knowledge/status")
async def get_knowledge_status():
    return {
        "status": "active",
        "model": "local-knowledge-model",
        "document_count": 128,
        "index_status": "up_to_date",
        "network_status": "offline",
        "data_storage": "local_only",
        "timestamp": datetime.now().isoformat()
    }

@router.post("/knowledge/search")
async def search_knowledge(data: dict):
    query = data.get("query", "")
    
    results = [
        {
            "id": 1,
            "title": f"与{query}相关的文档",
            "summary": f"这是关于{query}的搜索结果摘要内容。",
            "keywords": [query, "知识", "文档"],
            "score": 0.95
        }
    ]
    
    return {
        "query": query,
        "results": results,
        "model": "local-knowledge-model",
        "offline": True,
        "timestamp": datetime.now().isoformat()
    }

@router.post("/knowledge/summary")
async def generate_summary(data: dict):
    content = data.get("content", "")
    
    summary = f"这是对内容的自动生成摘要。\n\n核心要点：\n1. {content[:20]}...\n2. 内容分析完成\n3. 关键信息已提取"
    
    return {
        "summary": summary,
        "model": "local-knowledge-model",
        "offline": True,
        "timestamp": datetime.now().isoformat()
    }

@router.post("/knowledge/upload")
async def upload_knowledge(data: dict):
    file_name = data.get("file_name", "")
    
    return {
        "file_name": file_name,
        "status": "uploaded",
        "message": f"文件 {file_name} 已上传并处理",
        "model": "local-knowledge-model",
        "offline": True,
        "timestamp": datetime.now().isoformat()
    }