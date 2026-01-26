'use client';
import { useEffect, useState } from 'react';
import { AdminService } from '@/services/admin.service';
import { SocialQuest, CreateQuestDto, SocialPlatform, SocialAction, VerificationMethod, SponsorCampaign } from '@/types/admin';
import { Plus, X } from 'lucide-react';

export default function QuestsPage() {
  const [quests, setQuests] = useState<SocialQuest[]>([]);
  const [campaigns, setCampaigns] = useState<SponsorCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    try {
      const [questsData, campaignsData] = await Promise.all([
        AdminService.getQuests(),
        AdminService.getCampaigns()
      ]);
      setQuests(questsData);
      setCampaigns(campaignsData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Quests</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? 'Cancel' : 'New Quest'}
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-6 bg-white rounded-lg shadow border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Create New Quest</h2>
          <QuestForm campaigns={campaigns} onSuccess={() => {
            setShowForm(false);
            fetchData();
          }} />
        </div>
      )}

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rewards</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {quests.map((quest) => (
                <tr key={quest.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{quest.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap uppercase">{quest.platform}</td>
                  <td className="px-6 py-4 whitespace-nowrap uppercase">{quest.action}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {campaigns.find(c => c.id === quest.campaignId)?.name || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {quest.rewardPoints} pts
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${quest.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {quest.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
              {quests.length === 0 && (
                 <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">No quests found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function QuestForm({ campaigns, onSuccess }: { campaigns: SponsorCampaign[], onSuccess: () => void }) {
  const [formData, setFormData] = useState<Partial<CreateQuestDto>>({
    campaignId: campaigns[0]?.id,
    platform: SocialPlatform.TWITTER,
    action: SocialAction.FOLLOW,
    title: '',
    description: '',
    targetAccount: '',
    targetContentId: '',
    targetUrl: '',
    rewardPoints: '100',
    rewardTickets: 0,
    verificationMethod: VerificationMethod.OAUTH_API,
    sortOrder: 0,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await AdminService.createQuest(formData as CreateQuestDto);
      onSuccess();
    } catch (error) {
      alert('Failed to create quest');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">Campaign</label>
            <select name="campaignId" required value={formData.campaignId} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2">
                <option value="">Select a Campaign</option>
                {campaigns.map(c => <option key={c.id} value={c.id}>{c.name} ({c.companyName})</option>)}
            </select>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700">Platform</label>
           <select name="platform" value={formData.platform} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2">
            {Object.values(SocialPlatform).map(p => <option key={p} value={p}>{p}</option>)}
          </select> 
        </div>

         <div>
           <label className="block text-sm font-medium text-gray-700">Action</label>
           <select name="action" value={formData.action} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2">
            {Object.values(SocialAction).map(a => <option key={a} value={a}>{a}</option>)}
          </select> 
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input type="text" name="title" required value={formData.title} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>

         <div>
          <label className="block text-sm font-medium text-gray-700">Target Account / Details</label>
          <input type="text" name="targetAccount" required value={formData.targetAccount} onChange={handleChange} placeholder="@username or channel_id" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Target Content ID (Optional)</label>
          <input type="text" name="targetContentId" value={formData.targetContentId} onChange={handleChange} placeholder="Tweet ID, Video ID..." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
        
        <div>
           <label className="block text-sm font-medium text-gray-700">Target URL</label>
           <input type="url" name="targetUrl" required value={formData.targetUrl} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>

         <div>
          <label className="block text-sm font-medium text-gray-700">Verification</label>
          <select name="verificationMethod" value={formData.verificationMethod} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2">
            {Object.values(VerificationMethod).map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

         <div>
          <label className="block text-sm font-medium text-gray-700">Reward Points</label>
           <input type="number" name="rewardPoints" required value={formData.rewardPoints} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
      </div>

       <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea name="description" rows={3} value={formData.description} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
      
      <div className="flex justify-end">
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Creating...' : 'Create Quest'}
        </button>
      </div>
    </form>
  )
}
