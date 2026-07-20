import os
import httpx
from dotenv import load_dotenv

load_dotenv()

AGENS_API_KEY = os.getenv("AGENS_API_KEY")
AGENS_API_BASE_URL = os.getenv("AGENS_API_BASE_URL", "https://api.agens.ai/v1")

class AIService:
    def __init__(self):
        self.api_key = AGENS_API_KEY
        self.base_url = AGENS_API_BASE_URL
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

    async def chat_completion(self, messages, model="gpt-4o-mini", temperature=0.7, max_tokens=2000):
        try:
            url = f"{self.base_url}/chat/completions"
            payload = {
                "model": model,
                "messages": messages,
                "temperature": temperature,
                "max_tokens": max_tokens
            }
            async with httpx.AsyncClient(timeout=60) as client:
                response = await client.post(url, headers=self.headers, json=payload)
                response.raise_for_status()
                result = response.json()
                if "choices" in result and len(result["choices"]) > 0:
                    return result["choices"][0]["message"]["content"]
            return None
        except Exception as e:
            print(f"AI API Error: {str(e)}")
            return None

    async def generate_writing(self, topic, writing_type="article"):
        prompts = {
            "article": f"请写一篇关于'{topic}'的专业文章，包含引言、核心概念、实现方法、应用场景和总结，语言专业且流畅，字数约1500字。",
            "report": f"请生成一份关于'{topic}'的分析报告，包含行业背景、市场分析、竞争格局、发展趋势和建议，格式清晰，数据详实。",
            "summary": f"请对'{topic}'进行全面总结，提炼核心要点，包括关键概念、重要数据和结论，简洁明了，易于理解。",
            "creative": f"请围绕'{topic}'创作一篇创意文案，风格生动有趣，富有感染力，适合营销传播。"
        }
        
        prompt = prompts.get(writing_type, prompts["article"])
        messages = [
            {"role": "system", "content": "你是一个专业的内容创作助手，擅长撰写高质量的文章、报告和文案。"},
            {"role": "user", "content": prompt}
        ]
        
        content = await self.chat_completion(messages)
        if content:
            outline = self._extract_outline(content)
            return {
                "outline": outline,
                "content": content,
                "success": True
            }
        return {
            "outline": "",
            "content": "",
            "success": False
        }

    async def generate_code(self, requirement, language="python"):
        prompt = f"请根据以下需求生成{language}代码：{requirement}。请提供完整、可运行的代码，并包含详细注释。"
        messages = [
            {"role": "system", "content": f"你是一个专业的{language}开发工程师，擅长编写高质量、可维护的代码。"},
            {"role": "user", "content": prompt}
        ]
        
        content = await self.chat_completion(messages, max_tokens=3000)
        if content:
            return {
                "code": content,
                "success": True
            }
        return {
            "code": "",
            "success": False
        }

    async def generate_creative(self, topic):
        prompt = f"请为'{topic}'生成创意内容，包括：1. 创意概念描述；2. 视觉风格建议；3. 文案策划；4. 执行建议。"
        messages = [
            {"role": "system", "content": "你是一个创意总监，擅长品牌策划、视觉设计和文案创作。"},
            {"role": "user", "content": prompt}
        ]
        
        content = await self.chat_completion(messages)
        if content:
            return {
                "outline": content,
                "content": content,
                "success": True
            }
        return {
            "outline": "",
            "content": "",
            "success": False
        }

    async def summarize_text(self, text):
        prompt = f"请对以下文本进行总结，提取关键信息：{text[:5000]}"
        messages = [
            {"role": "system", "content": "你是一个专业的文本分析助手，擅长提取关键信息和生成摘要。"},
            {"role": "user", "content": prompt}
        ]
        
        content = await self.chat_completion(messages, max_tokens=500)
        return content or ""

    async def extract_keywords(self, text):
        prompt = f"请从以下文本中提取5-10个关键词：{text[:3000]}"
        messages = [
            {"role": "system", "content": "你是一个专业的文本分析助手，擅长提取关键词。"},
            {"role": "user", "content": prompt}
        ]
        
        content = await self.chat_completion(messages, max_tokens=200)
        if content:
            return [k.strip() for k in content.replace("、", ",").replace("-", ",").split(",") if k.strip()]
        return []

    def _extract_outline(self, content):
        lines = content.split("\n")
        outline_lines = []
        for line in lines:
            if line.startswith("#"):
                outline_lines.append(line.strip())
        return "\n".join(outline_lines[:10])

    async def generate_image(self, prompt, style="modern", size="1024x1024", count=1):
        try:
            url = f"{self.base_url}/images/generations"
            payload = {
                "prompt": prompt,
                "style": style,
                "size": size,
                "n": count
            }
            async with httpx.AsyncClient(timeout=120) as client:
                response = await client.post(url, headers=self.headers, json=payload)
                response.raise_for_status()
                result = response.json()
                
                images = []
                if "data" in result:
                    for item in result["data"]:
                        images.append({
                            "url": item.get("url", ""),
                            "prompt": prompt,
                            "style": style,
                            "size": size,
                            "status": "completed"
                        })
                return {"images": images, "success": True}
        except Exception as e:
            print(f"Image Generation Error: {str(e)}")
            return {"images": [], "success": False}

    async def generate_video(self, prompt, style="modern", duration=10, resolution="1080p"):
        try:
            url = f"{self.base_url}/videos/generations"
            payload = {
                "prompt": prompt,
                "style": style,
                "duration": duration,
                "resolution": resolution
            }
            async with httpx.AsyncClient(timeout=180) as client:
                response = await client.post(url, headers=self.headers, json=payload)
                response.raise_for_status()
                result = response.json()
                
                video = {}
                if "data" in result and len(result["data"]) > 0:
                    data = result["data"][0]
                    video = {
                        "url": data.get("url", ""),
                        "thumbnail": data.get("thumbnail", ""),
                        "prompt": prompt,
                        "style": style,
                        "duration": duration,
                        "resolution": resolution,
                        "status": "completed"
                    }
                return {"video": video, "success": True}
        except Exception as e:
            print(f"Video Generation Error: {str(e)}")
            return {"video": {}, "success": False}

ai_service = AIService()