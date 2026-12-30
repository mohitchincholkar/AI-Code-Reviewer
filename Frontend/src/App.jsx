
import React, { useState } from 'react';
import * as CodeEditor from 'react-simple-code-editor';
import Prism from 'prismjs';
import axios from 'axios';

import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import './App.css';

const Editor = CodeEditor.default.default;

function App() {
  const [code, setCode] = useState(
    [
      'function sum() {',
      '  return 1 + 1;',
      '}',
      '',
      'console.log(sum());'
    ].join('\n')
  );

  const [review, setReview] = useState(
    'Your code review will appear here...'
  );

  const [loading, setLoading] = useState(false);

  const reviewCode = async () => {
    if (!code.trim()) {
      setReview('Please enter some code first.');
      return;
    }

    try {
      setLoading(true);
      setReview('AI is reviewing your code...');

      const response = await axios.post(
        'https://ai-code-reviewer-ba4r.onrender.com',
        { code },
        { timeout: 60000 }
      );

      setReview(
        response.data.review || 'No review received.'
      );

    } catch (error) {
      console.error('Review Error:', error);

      if (error.code === 'ECONNABORTED') {
        setReview('Request timed out. Please try again.');
      } 
      else if (error.response?.status === 429) {
        setReview(
          'Gemini API daily quota exceeded. Please try again after quota reset.'
        );
      } 
      else if (error.response?.status === 503) {
        setReview(
          'AI service is temporarily unavailable. Please try again later.'
        );
      } 
      else if (error.response?.data?.message) {
        setReview(error.response.data.message);
      } 
      else {
        setReview(
          'Unable to connect to backend. Please check your server.'
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>AI Code Reviewer</h1>

      <div className="container">
        <div className="editor-section">
          <h2>Code Editor</h2>

          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(code) =>
              Prism.highlight(
                code,
                Prism.languages.javascript,
                'javascript'
              )
            }
            padding={15}
            className="code-editor"
          />

          <button
            className="review-btn"
            onClick={reviewCode}
            disabled={loading}
          >
            {loading ? 'Reviewing...' : 'Review Code'}
          </button>
        </div>

        <div className="review-section">
          <h2>AI Code Review</h2>

          <div className="review-result">
            {review}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
