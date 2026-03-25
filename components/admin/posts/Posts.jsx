"use client"
import { Posts, deletePost } from "@/lib/post";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { FaPlusCircle } from "react-icons/fa";
import { toast } from "react-toastify";


const PostComponent = () => {
    const [posts, setPost] = useState([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()
    useEffect(() => {
        const postsFatch = async () => {
            try {
                const data = await Posts()
                setPost(data)
            } catch (e) {
                toast("Data Fatching Problem")
            } finally {
                setLoading(false)
            }
        }
        postsFatch()
    }, [])

    const handleDelete = async(id) => {
        setLoading(true)
        try {
            if (!confirm("Are you sure? " + id)) return;
            await deletePost(id)
            setPost(posts.filter(post => post.id !== id))
            toast.success('Deleted Successfully')
        } catch (e) {
            console.log(e)
            toast.error("Delete Problem")
        } finally {
            setLoading(false)
        }
    }

    const columns = [
        {
            name: 'Id',
            selector: row => row.id,
            sortable: true,
            width: '60px'
        },
        {
            name: 'Title',
            selector: row => row.title,
            sortable: true,
            wrap: true
        },
        {
            name: 'Content',
            selector: row => row.content,
            sortable: true,
            wrap: true,
            cell: row => {
                const plainText = row.content.replace(/<[^>]+>/g, "");
                const truncated = plainText.length > 100 ? plainText.substring(0, 100) + "..." : plainText;
                return <span>{truncated}</span>;
            }
        },
        {
            name: 'Image',
            selector: row => row.image_url,
            sortable: false,
            cell: row => row.image_url ? (
                <img src={row.image_url} alt={row.title} style={{ width: '80px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
            ) : (
                <span>No Image</span>
            )
        },
        {
            name: 'Actions',
            sortable: false,
            cell: row => (
                <div className="d-flex gap-2">
                    <Link href={`/admin/posts/edit/${row.slug}`} className="btn btn-sm btn-warning">Edit</Link>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(row.id)} disabled={loading}>
                        {loading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-1"></span>
                            Deleting...
                        </>
                        ) : 'Delete'}
                        </button>
                </div>
            )
        }
    ];


    return (
        <>
            <div className="card ">
                <div className="card-header d-flex justify-content-between align-items-center">
                    <h3>Posts Lists</h3>
                    <Link href="/admin/posts/create" className="btn btn-sm btn-info d-flex gap-1 align-items-center"><FaPlusCircle />  Create Post</Link>
                </div>
                <div className="card-body">
                    <DataTable
                        columns={columns}
                        data={posts}
                        progressPending={loading}
                        pagination
                        paginationPerPage={25}
                        responsive
                    />
                </div>
            </div>
        </>
    )
}

export default PostComponent;