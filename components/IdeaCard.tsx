
import React from 'react';
import { SideHustleIdea } from '../types';

interface IdeaCardProps {
  idea: SideHustleIdea;
}

const DollarSignIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1h4v1m-4 10v1h4v-1m-4-10a2.25 2.25 0 00-2.25 2.25c0 1.628.771 3.074 1.874 4.062a2.25 2.25 0 010 3.876C9.771 16.926 9 18.372 9 20a2.25 2.25 0 002.25 2.25h1.5a2.25 2.25 0 002.25-2.25c0-1.628-.771-3.074-1.874-4.062a2.25 2.25 0 010-3.876C14.229 9.074 15 7.628 15 6a2.25 2.25 0 00-2.25-2.25h-1.5z" />
    </svg>
);

const CheckListIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
);


const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:border-cyan-400/50">
      <h3 className="text-xl font-bold text-cyan-300 mb-2">{idea.title}</h3>
      <p className="text-slate-300 mb-4 text-sm leading-relaxed">{idea.description}</p>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <DollarSignIcon className="h-6 w-6 text-green-400 flex-shrink-0" />
          <div>
            <p className="text-xs text-slate-400 font-semibold">Potansiyel Kazanç</p>
            <p className="text-green-300 font-medium">{idea.potential_earnings}</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <CheckListIcon className="h-6 w-6 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-slate-400 font-semibold">Gerekenler</p>
            <ul className="list-disc list-inside mt-1">
              {idea.requirements.map((req, index) => (
                <li key={index} className="text-amber-300 text-sm">{req}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;
